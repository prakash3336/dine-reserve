// src/pages/OwnerReservations.jsx (New: List and manage reservations for owner)
import React, { useEffect, useState } from 'react';
import * as reservationService from '../services/reservationService';
import ReservationCard from '../components/ReservationCard';

function OwnerReservations() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // Assume getForOwner needs restaurantId; if multiple restaurants, list and fetch per.
    // For simplicity, assume single restaurant or aggregate.
    // TODO: Fetch owned restaurants, then get reservations for each.
    reservationService.getForOwner(/*restaurantId*/) // Adjust
      .then(setReservations)
      .catch(() => setError('Failed to load reservations'))
      .finally(() => setLoading(false));
  }, []);

  const handleConfirm = (id) => {
    reservationService.confirm(id).then((updated) => {
      setReservations(reservations.map((r) => (r.id === id ? updated : r)));
    });
  };

  const handleReject = (id) => {
    reservationService.reject(id).then((updated) => {
      setReservations(reservations.map((r) => (r.id === id ? updated : r)));
    });
  };

  const handleCancel = (id) => {
    reservationService.cancel(id).then((updated) => {
      setReservations(reservations.map((r) => (r.id === id ? updated : r)));
    });
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-8">My Reservations</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reservations.map((reservation) => (
          <div key={reservation.id} className="bg-white p-6 rounded-lg shadow-md">
            <ReservationCard reservation={reservation} onCancel={handleCancel} />
            {reservation.status === 'PENDING' && (
              <div className="flex gap-2 mt-4">
                <button onClick={() => handleConfirm(reservation.id)} className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
                  Confirm
                </button>
                <button onClick={() => handleReject(reservation.id)} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
                  Reject
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default OwnerReservations;