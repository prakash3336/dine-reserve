import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { create, getForOwner, confirm, reject, cancel } from '../services/reservationService';

function RestaurantCard({ restaurant }) {
  const [showModal, setShowModal] = useState(false);
  const [showReservationsModal, setShowReservationsModal] = useState(false);
  const [reservations, setReservations] = useState([]);
  const [reservationDate, setReservationDate] = useState('');
  const [reservationTime, setReservationTime] = useState('');
  const [partySize, setPartySize] = useState(2);
  const [customerName, setCustomerName] = useState('');
  const [loadingReservations, setLoadingReservations] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(null);

  // Get user info from localStorage
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const isOwner = user.role === 'OWNER';

  const handleReserveClick = () => {
    setShowModal(true);
  };

  const handleShowReservations = async () => {
    setLoadingReservations(true);
    try {
      const reservationsData = await getForOwner(restaurant.id);
      setReservations(reservationsData);
      setShowReservationsModal(true);
    } catch (error) {
      console.error('Error fetching reservations:', error);
      alert('Failed to load reservations');
    } finally {
      setLoadingReservations(false);
    }
  };

  const handleReservationConfirm = async (e) => {
    e.preventDefault();
    
    try {
      const reservationData = {
        customerName,
        reservationDate,
        reservationTime,
        partySize,
        restaurantId: restaurant.id,
        status: "PENDING"
      };
      
      await create(reservationData);
      
      // Close modal and reset form
      setShowModal(false);
      setReservationDate('');
      setReservationTime('');
      setPartySize(2);
      setCustomerName('');
      
      // Show success message
      alert(`Your reservation at ${restaurant.name} has been confirmed!`);
    } catch (error) {
      console.error('Error creating reservation:', error);
      alert('Failed to create reservation');
    }
  };

  const handleStatusUpdate = async (reservationId, newStatus) => {
    setUpdatingStatus(reservationId);
    try {
      // Call the appropriate API function based on the new status
      if (newStatus === 'CONFIRMED') {
        await confirm(reservationId);
      } else if (newStatus === 'REJECTED') {
        await reject(reservationId);
      } else if (newStatus === 'CANCELLED') {
        await cancel(reservationId);
      }
      
      // Update local state to reflect the change
      setReservations(prev => prev.map(res => 
        res.id === reservationId ? {...res, status: newStatus} : res
      ));
    } catch (error) {
      console.error('Error updating reservation status:', error);
      alert('Failed to update reservation status');
    } finally {
      setUpdatingStatus(null);
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'CONFIRMED':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'CANCELLED':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'REJECTED':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'CONFIRMED':
        return (
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"></path>
          </svg>
        );
      case 'PENDING':
        return (
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
        );
      case 'CANCELLED':
        return (
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        );
      case 'REJECTED':
        return (
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <motion.div 
        className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:scale-105"
        whileHover={{ y: -5 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="relative h-48 overflow-hidden">
          <img 
            src={restaurant.image}
            alt={restaurant.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 right-4 bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
            {restaurant.cuisine}
          </div>
        </div>
        
        <div className="p-5">
          <h2 className="text-xl font-bold text-gray-800 mb-2">{restaurant.name}</h2>
          <div className="flex items-center text-gray-600 mb-2">
            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"></path>
            </svg>
            <p className="text-sm">{restaurant.address}</p>
          </div>
          
          <div className="flex items-center text-gray-600 mb-4">
            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"></path>
            </svg>
            <p className="text-sm">Open: {restaurant.openingTime} - {restaurant.closingTime}</p>
          </div>
          
          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-500">
              <span className="font-semibold">{restaurant.totalTables}</span> tables available
            </div>
            <div className="flex space-x-2">
              {isOwner && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                  onClick={handleShowReservations}
                  disabled={loadingReservations}
                >
                  {loadingReservations ? 'Loading...' : 'Show Reservations'}
                </motion.button>
              )}
              {!isOwner && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                  onClick={handleReserveClick}
                >
                  Reserve Now
                </motion.button>
              )}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Reservation Modal (for customers) */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <motion.div 
              className="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3 }}
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">Reserve at {restaurant.name}</h2>
                  <button 
                    onClick={() => setShowModal(false)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                
                <form onSubmit={handleReservationConfirm}>
                  <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Your Name</label>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                      placeholder="Enter your full name"
                    />
                  </div>
                  
                  <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Date</label>
                    <input
                      type="date"
                      value={reservationDate}
                      onChange={(e) => setReservationDate(e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>
                  
                  <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Time</label>
                    <input
                      type="time"
                      value={reservationTime}
                      onChange={(e) => setReservationTime(e.target.value)}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>
                  
                  <div className="mb-6">
                    <label className="block text-gray-700 mb-2">Party Size</label>
                    <select
                      value={partySize}
                      onChange={(e) => setPartySize(parseInt(e.target.value))}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                        <option key={num} value={num}>{num} {num === 1 ? 'guest' : 'guests'}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="flex justify-end space-x-3">
                    <button
                      type="button"
                      onClick={() => setShowModal(false)}
                      className="px-4 py-2 text-gray-700 hover:text-gray-900 font-medium"
                    >
                      Cancel
                    </button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      type="submit"
                      className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                    >
                      Confirm Reservation
                    </motion.button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Reservations Modal (for owners) */}
      <AnimatePresence>
        {showReservationsModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <motion.div 
              className="bg-white rounded-xl shadow-2xl max-w-4xl w-full overflow-hidden max-h-[80vh] overflow-y-auto"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3 }}
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">Reservations for {restaurant.name}</h2>
                  <button 
                    onClick={() => setShowReservationsModal(false)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                
                {reservations.length === 0 ? (
                  <p className="text-gray-600 text-center py-4">No reservations found.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Customer
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Date & Time
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Party Size
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Status
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {reservations.map((reservation) => (
                          <tr key={reservation.id}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                              {reservation.customerName}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {new Date(reservation.reservationDate).toLocaleDateString()} at {reservation.reservationTime}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              <span className="inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-blue-800 bg-blue-100 rounded-full">
                                {reservation.partySize} {reservation.partySize === 1 ? 'guest' : 'guests'}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(reservation.status)}`}>
                                {getStatusIcon(reservation.status)}
                                {reservation.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                              {reservation.status === 'PENDING' && (
                                <div className="flex space-x-2">
                                  <button
                                    onClick={() => handleStatusUpdate(reservation.id, 'CONFIRMED')}
                                    disabled={updatingStatus === reservation.id}
                                    className="text-green-600 hover:text-green-900 bg-green-50 hover:bg-green-100 px-3 py-1 rounded-md text-sm font-medium transition-colors"
                                  >
                                    {updatingStatus === reservation.id ? 'Updating...' : 'Confirm'}
                                  </button>
                                  <button
                                    onClick={() => handleStatusUpdate(reservation.id, 'REJECTED')}
                                    disabled={updatingStatus === reservation.id}
                                    className="text-red-600 hover:text-red-900 bg-red-50 hover:bg-red-100 px-3 py-1 rounded-md text-sm font-medium transition-colors"
                                  >
                                    {updatingStatus === reservation.id ? 'Updating...' : 'Reject'}
                                  </button>
                                </div>
                              )}
                              {reservation.status === 'CONFIRMED' && (
                                <button
                                  onClick={() => handleStatusUpdate(reservation.id, 'CANCELLED')}
                                  disabled={updatingStatus === reservation.id}
                                  className="text-red-600 hover:text-red-900 bg-red-50 hover:bg-red-100 px-3 py-1 rounded-md text-sm font-medium transition-colors"
                                >
                                  {updatingStatus === reservation.id ? 'Updating...' : 'Cancel'}
                                </button>
                              )}
                              {(reservation.status === 'REJECTED' || reservation.status === 'CANCELLED') && (
                                <button
                                  onClick={() => handleStatusUpdate(reservation.id, 'PENDING')}
                                  disabled={updatingStatus === reservation.id}
                                  className="text-yellow-600 hover:text-yellow-900 bg-yellow-50 hover:bg-yellow-100 px-3 py-1 rounded-md text-sm font-medium transition-colors"
                                >
                                  {updatingStatus === reservation.id ? 'Updating...' : 'Reopen'}
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

export default RestaurantCard;