import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import reservationService from '../services/reservationService';
import restaurantService from '../services/restaurantService';

function Home() {
  const [reservations, setReservations] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showQuickActions, setShowQuickActions] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [reservationData, restaurantData] = await Promise.all([
          reservationService.getForCustomer(),
          restaurantService.getAll()
        ]);
        
        setReservations(reservationData);
        setRestaurants(restaurantData);
      } catch (err) {
        setError('Failed to load data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleCancelReservation = async (id) => {
    try {
      await reservationService.cancel(id);
      setReservations(reservations.filter(res => res.id !== id));
    } catch (err) {
      setError('Failed to cancel reservation');
      console.error(err);
    }
  };

  // Filter reservations based on active tab
  const filteredReservations = reservations.filter(reservation => {
    if (activeTab === 'all') return true;
    return reservation.status === activeTab.toUpperCase();
  });

  // Filter restaurants based on search term
  const filteredRestaurants = restaurants.filter(restaurant =>
    restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    restaurant.cuisine.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // New feature: Get upcoming reservations (next 7 days)
  const upcomingReservations = reservations.filter(res => {
    const resDate = new Date(`${res.reservationDate}T${res.reservationTime}`);
    const today = new Date();
    const nextWeek = new Date();
    nextWeek.setDate(today.getDate() + 7);
    return resDate >= today && resDate <= nextWeek && res.status === 'CONFIRMED';
  });

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
      </div>
    </div>
  );
  
  if (error) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center text-red-500 bg-white p-8 rounded-lg shadow-md max-w-md">
        <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="text-xl font-semibold">{error}</p>
        <button 
          onClick={() => window.location.reload()} 
          className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
        >
          Try Again
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-cover bg-center bg-fixed" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80')" }}>
      {/* Overlay for better readability */}
      <div className="min-h-screen bg-black bg-opacity-60">
        <div className="container mx-auto px-4 py-8">
          <header className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-5">Welcome to Your Dining Dashboard</h1>
            <p className="text-gray-200 mt-10 text-lg">Manage your reservations and explore restaurants</p>
          </header>

          {/* Quick Actions Bar */}
          <div className="flex justify-center mb-8">
            <div className="bg-white bg-opacity-95 rounded-xl p-4 shadow-lg flex flex-wrap gap-4 justify-center">
              <button 
                onClick={() => window.location.href = '/restaurants'} 
                className="flex items-center bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Book a Table
              </button>
              <button 
                onClick={() => setShowQuickActions(!showQuickActions)} 
                className="flex items-center bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Quick Actions
              </button>
              <button 
                onClick={() => window.location.href = '/profile'} 
                className="flex items-center bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition-colors"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                My Profile
              </button>
            </div>
          </div>

          {/* Expanded Quick Actions */}
          {showQuickActions && (
            <div className="bg-white bg-opacity-95 rounded-xl p-4 shadow-lg mb-8 grid grid-cols-2 md:grid-cols-4 gap-4">
              <button className="flex flex-col items-center p-3 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                <svg className="w-6 h-6 text-blue-500 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-sm">Make Reservation</span>
              </button>
              <button className="flex flex-col items-center p-3 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                <svg className="w-6 h-6 text-green-500 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                <span className="text-sm">View Bookings</span>
              </button>
              <button className="flex flex-col items-center p-3 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                <svg className="w-6 h-6 text-yellow-500 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-sm">Find Restaurants</span>
              </button>
              <button className="flex flex-col items-center p-3 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                <svg className="w-6 h-6 text-red-500 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 极速赛车开奖直播 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                <span className="text-sm">Favorites</span>
              </button>
            </div>
          )}

          {/* Search Bar for Restaurants */}
          <div className="mb-10 max-w-2xl mx-auto">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/200极速赛车开奖直播0/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-极速赛车开奖直播6m2-5a7 7 极速赛车开奖直播 11-14 0 7 7 0 0114 0z"></path>
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search restaurants by name or cuisine..."
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            <div className="bg-white bg-opacity-95 backdrop-blur-sm rounded-xl p-6 shadow-lg text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">{reservations.length}</div>
              <h3 className="text-lg font-semibold text-gray-800">Total Reservations</h3>
              <p className="text-gray-600">All your bookings</p>
            </div>
            
            <div className="bg-white bg-opacity-95 backdrop-blur-sm rounded-xl p-6 shadow-lg text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {reservations.filter(r => r.status === 'CONFIRMED').length}
              </div>
              <h3 className="text-lg font-semibold text-gray-800">Confirmed</h3>
              <p className="text-gray-600">Upcoming reservations</p>
            </div>
            
            <div className="bg-white bg-opacity-95 backdrop-blur-sm rounded-xl p极速赛车开奖直播-6 shadow-lg text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">{restaurants.length}</div>
              <h3 className="text-lg font-semibold text-gray-800">Restaurants</h3>
              <p className="text-gray-600">Places to discover</p>
            </div>

            <div className="bg-white bg-opacity-95 backdrop-blur-sm rounded-xl p-6 shadow-lg text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">{upcomingReservations.length}</div>
              <h3 className="text-lg font-semibold text-gray-800">Upcoming</h3>
              <p className="text-gray-600">Next 7 days</p>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Reservations Section */}
            <section className="bg-white bg-opacity-95 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4 sm:mb-0">My Reservations</h2>
                
                {/* Tab Navigation */}
                <div className="flex space-x-2 bg-gray-100 p-1 rounded-lg">
                  {['All', 'Confirmed', 'Pending', 'Cancelled'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab.toLowerCase())}
                      className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                        activeTab === tab.toLowerCase() 
                          ? 'bg-blue-500 text-white' 
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>
              
              {filteredReservations.length === 0 ? (
                <div className="text-center py-12">
                  <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2极速赛车开奖直播v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  <p className="text-gray-600">No {activeTab !== 'all' ? activeTab : ''} reservations found.</p>
                  <button 
                    onClick={() => window.location.href = '/restaurants'} 
                    className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    Book a Table
                  </button>
                </div>
              ) : (
                <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                  {filteredReservations.map((reservation) => (
                    <div
                      key={reservation.id}
                      className="border border-gray-200 rounded-xl p-4 shadow-sm bg-white hover:shadow-md transition-shadow"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="font-semibold text-lg text-gray-800">
                          Reservation #{reservation.id}
                        </h3>
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          reservation.status === 'CONFIRMED' ? 'bg-green-100 text-green-800' :
                          reservation.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                          reservation.status === 'CANCELLED' ? 'bg-red-100 text-red-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {reservation.status}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2 text-gray-600 text-sm">
                        <div className="flex items-center">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap极速赛车开奖直播="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 极速赛车开奖直播 002 2z" />
                          </svg>
                          <span>{reservation.reservationDate}</span>
                        </div>
                        
                        <div className="flex items-center">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0极速赛车开奖直播z" />
                          </svg>
                          <span>{reservation.reservationTime}</span>
                        </div>
                        
                        <div className="flex items-center">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-极速赛车开奖直播6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 极速赛车开奖直播 11-4 0 2 2 0 014 0z" />
                          </svg>
                          <span>{reservation.partySize} {reservation.partySize > 1 ? 'people' : 'person'}</span>
                        </div>
                      </div>
                      
                      {reservation.status === 'PENDING' && (
                        <div className="mt-4 flex justify-end">
                          <button
                            onClick={() => handleCancelReservation(reservation.id)}
                            className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition-colors flex items-center"
                          >
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                            Cancel
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Restaurants Section */}
            <section className="bg-white bg-opacity-95 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-semibold text-gray-800">Featured Restaurants</h2>
                <button 
                  onClick={() => window.location.href = '/restaurants'} 
                  className="text-blue-500 hover:text-blue-700 font-medium flex items-center text-sm"
                >
                  View all
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
              
              {filteredRestaurants.length === 0 ? (
                <div className="text-center py-12">
                  <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0极速赛车开奖直播h5M9 7h1m-1 4h1m4-4极速赛车开奖直播h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  <p className="text-gray-600">No restaurants found.</p>
                </div>
              ) : (
                <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                  {filteredRestaurants.slice(0, 4).map((restaurant) => (
                    <div
                      key={restaurant.id}
                      className="border border-gray-200 rounded-xl overflow-hidden shadow-sm bg-white hover:shadow-md transition-shadow"
                    >
                      <div className="flex">
                        <div className="w-24 h-24 bg-gray-300 flex items-center justify-center">
                          <svg className="w-10 h-10 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
                          </svg>
                        </div>
                        <div className="p-4 flex-1">
                          <h3 className="font-semibold text-lg text-gray-800 mb-1">{restaurant.name}</h3>
                          <p className="text-gray-600 text-sm mb-2 flex items-center">
                            <svg className="w-4 h-4 mr-1 text-yellow-500" fill="currentColor" viewBox="0 极速赛车开奖直播0 20 20" xmlns="http://www.w3.org/2000/svg">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118极速赛车开奖直播l1.极速赛车开奖直播07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                            {restaurant.cuisine}
                          </p>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-500">
                              Open: {restaurant.openingTime} - {restaurant.closingTime}
                            </span>
                            <button 
                              onClick={() => window.location.href = `/restaurants/${restaurant.id}`}
                              className="text-blue-500 hover:text-blue-700 text-sm font-medium"
                            >
                              View
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>

          <footer className="text-center text-gray-300 mt-12 py-6">
            <p>© {new Date().getFullYear()} Restaurant Reservation System</p>
          </footer>
        </div>
      </div>
    </div>
  );
}

export default Home;