import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import reservationService from '../services/reservationService';
import ReservationCard from '../components/ReservationCard';
import { motion, AnimatePresence } from 'framer-motion';

const CustomerDashboard = () => {
  const [activeTab, setActiveTab] = useState('upcoming');
  const [reservations, setReservations] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    upcoming: 0,
    completed: 0,
    cancelled: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchReservations = async () => {
      try {
        setLoading(true);
        const data = await reservationService.getForCustomer();
        setReservations(data);
        
        // Calculate statistics
        const now = new Date();
        const upcoming = data.filter(res => {
          const resDate = new Date(`${res.reservationDate}T${res.reservationTime}`);
          return res.status === 'CONFIRMED' && resDate > now;
        }).length;
        
        const completed = data.filter(res => {
          const resDate = new Date(`${res.reservationDate}T${res.reservationTime}`);
          return res.status === 'CONFIRMED' && resDate <= now;
        }).length;
        
        const cancelled = data.filter(res => res.status === 'CANCELLED').length;
        
        setStats({
          total: data.length,
          upcoming,
          completed,
          cancelled
        });
      } catch (err) {
        setError('Failed to load reservations');
        console.error('Error fetching reservations:', err);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchReservations();
    }
  }, [user]);

  const handleCancelReservation = async (id) => {
    try {
      await reservationService.cancel(id);
      setReservations(reservations.map(res => 
        res.id === id ? { ...res, status: 'CANCELLED' } : res
      ));
      
      // Update stats
      setStats(prev => ({
        ...prev,
        upcoming: prev.upcoming - 1,
        cancelled: prev.cancelled + 1
      }));
      
      setSuccess('Reservation cancelled successfully');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to cancel reservation');
      console.error('Error cancelling reservation:', err);
      setTimeout(() => setError(''), 3000);
    }
  };

  // Filter and sort reservations
  const filterAndSortReservations = (reservationsList) => {
    let filtered = reservationsList;
    
    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(res => 
        res.restaurantName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        res.restaurantCuisine?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Apply sorting
    switch (sortBy) {
      case 'date':
        filtered.sort((a, b) => new Date(`${a.reservationDate}T${a.reservationTime}`) - 
                               new Date(`${b.reservationDate}T${b.reservationTime}`));
        break;
      case 'name':
        filtered.sort((a, b) => a.restaurantName?.localeCompare(b.restaurantName));
        break;
      case 'status':
        filtered.sort((a, b) => a.status.localeCompare(b.status));
        break;
      default:
        break;
    }
    
    return filtered;
  };

  const upcomingReservations = filterAndSortReservations(reservations.filter(res => {
    if (res.status !== 'CONFIRMED') return false;
    const resDate = new Date(`${res.reservationDate}T${res.reservationTime}`);
    return resDate > new Date();
  }));

  const pastReservations = filterAndSortReservations(reservations.filter(res => {
    if (res.status !== 'CONFIRMED') return false;
    const resDate = new Date(`${res.reservationDate}T${res.reservationTime}`);
    return resDate <= new Date();
  }));

  const cancelledReservations = filterAndSortReservations(reservations.filter(res => res.status === 'CANCELLED'));

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div 
          className="mb-8 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Welcome back, {user?.name}</h1>
          <p className="text-gray-600">Manage your dining reservations and discover new experiences</p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { title: 'Total Reservations', value: stats.total, color: 'blue', icon: '📅' },
            { title: 'Upcoming', value: stats.upcoming, color: 'green', icon: '⏰' },
            { title: 'Completed', value: stats.completed, color: 'purple', icon: '✅' },
            { title: 'Cancelled', value: stats.cancelled, color: 'red', icon: '❌' }
          ].map((stat, index) => (
            <motion.div 
              key={stat.title}
              className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500 hover:shadow-xl transition-shadow"
              style={{ borderLeftColor: `var(--color-${stat.color})` }}
              whileHover={{ y: -5 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="flex items-center">
                <div className="text-2xl mr-4">{stat.icon}</div>
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="flex-1">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Search reservations by restaurant or cuisine..."
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="w-full md:w-auto">
              <select
                className="w-full md:w-auto px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="date">Sort by Date</option>
                <option value="name">Sort by Name</option>
                <option value="status">Sort by Status</option>
              </select>
            </div>
            <button
              onClick={() => window.location.href = '/restaurants'}
              className="w-full md:w-auto bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
              </svg>
              New Reservation
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-lg mb-6 overflow-hidden">
          <nav className="flex flex-col sm:flex-row">
            {[
              { id: 'upcoming', label: 'Upcoming Reservations', icon: '📅', count: upcomingReservations.length },
              { id: 'past', label: 'Past Reservations', icon: '✅', count: pastReservations.length },
              { id: 'cancelled', label: 'Cancelled', icon: '❌', count: cancelledReservations.length }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-6 font-medium text-sm flex items-center justify-center flex-1 ${
                  activeTab === tab.id
                    ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-500'
                    : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
                {tab.count > 0 && (
                  <span className="ml-2 bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>

        {/* Notifications */}
        <AnimatePresence>
          {error && (
            <motion.div 
              className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6 flex justify-between items-center"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <span>{error}</span>
              <button onClick={() => setError('')} className="text-red-700 hover:text-red-900">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {success && (
            <motion.div 
              className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6 flex justify-between items-center"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <span>{success}</span>
              <button onClick={() => setSuccess('')} className="text-green-700 hover:text-green-900">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tab Content */}
        <div className="mb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'upcoming' && (
                <div>
                  <h2 className="text-2xl font-semibold mb-6 flex items-center">
                    <span className="mr-2">⏰</span> Upcoming Reservations
                  </h2>
                  {upcomingReservations.length === 0 ? (
                    <div className="bg-white rounded-xl shadow-lg p-8 text-center">
                      <div className="text-6xl mb-4">🍽️</div>
                      <h3 className="text-xl font-semibold text-gray-800 mb-2">No upcoming reservations</h3>
                      <p className="text-gray-600 mb-6">You don't have any upcoming dining plans yet.</p>
                      <button
                        onClick={() => window.location.href = '/restaurants'}
                        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center"
                      >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 极速赛车开奖直播 002 2z"></path>
                        </svg>
                        Browse Restaurants
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {upcomingReservations.map(reservation => (
                        <ReservationCard
                          key={reservation.id}
                          reservation={reservation}
                          onCancel={handleCancelReservation}
                          showActions={true}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'past' && (
                <div>
                  <h2 className="text-2xl font-semibold mb-6 flex items-center">
                    <span className="mr-2">✅</span> Past Reservations
                  </h2>
                  {pastReservations.length === 0 ? (
                    <div className="bg-white rounded-xl shadow-lg p-8 text-center">
                      <div className="text-6xl mb-4">📝</div>
                      <h3 className="text-xl font-semibold text-gray-800 mb-2">No past reservations</h3>
                      <p className="text-gray-600">Your dining history will appear here after your first reservation.</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {pastReservations.map(reservation => (
                        <ReservationCard
                          key={reservation.id}
                          reservation={reservation}
                          onCancel={handleCancelReservation}
                          showActions={false}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'cancelled' && (
                <div>
                  <h2 className="text-2xl font-semibold mb-6 flex items-center">
                    <span className="mr-2">❌</span> Cancelled Reservations
                  </h2>
                  {cancelledReservations.length === 0 ? (
                    <div className="bg-white rounded-xl shadow-lg p-8 text-center">
                      <div className="text-6xl mb-4">🎉</div>
                      <h3 className="text-xl font-semibold text-gray-800 mb-2">No cancelled reservations</h3>
                      <p className="text-gray-600">You haven't cancelled any reservations yet.</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {cancelledReservations.map(reservation => (
                        <ReservationCard
                          key={reservation.id}
                          reservation={reservation}
                          onCancel={handleCancelReservation}
                          showActions={false}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => window.location.href = '/restaurants'}
              className="p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors text-center"
            >
              <div className="text-2xl mb-2">🍔</div>
              <h3 className="font-semibold text-blue-800">Find Restaurants</h3>
              <p className="text-sm text-gray-600">Discover new dining options</p>
            </button>
            <button
              onClick={() => window.location.href = '/profile'}
              className="p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors text-center"
            >
              <div className="text-2xl mb-2">👤</div>
              <h3 className="font-semibold text-green-800">Profile Settings</h3>
              <p className="text-sm text-gray-600">Update your preferences</p>
            </button>
            <button
              onClick={() => window.location.href = '/help'}
              className="p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors text-center"
            >
              <div className="text-2xl mb-2">❓</div>
              <h3 className="font-semibold text-purple-800">Help Center</h3>
              <p className="text-sm text-gray-600">Get assistance</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboard;