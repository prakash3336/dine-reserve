import { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { getById } from '../services/restaurantService';
import { create } from '../services/reservationService';

export default function RestaurantDetail() {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [restaurant, setRestaurant] = useState(null);
  const [reservationDate, setDate] = useState('');
  const [reservationTime, setTime] = useState('');
  const [partySize, setParty] = useState(2);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRestaurant = async () => {
      try {
        setLoading(true);
        const restaurantData = await getById(id);
        setRestaurant(restaurantData);
      } catch (err) {
        console.error('Failed to load restaurant details:', err);
        setError('Failed to load restaurant details');
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurant();
  }, [id]);

  const submit = async (e) => {
    e.preventDefault();
    if (!user) {
      setError('Please log in to make a reservation');
      return;
    }
    
    // Validate date and time
    const selectedDateTime = new Date(`${reservationDate}T${reservationTime}`);
    const now = new Date();
    
    if (selectedDateTime <= now) {
      setError('Please select a future date and time');
      return;
    }

    setMessage('');
    setError('');
    
    try {
      await create({
        restaurantId: Number(id),
        reservationDate,
        reservationTime,
        partySize: Number(partySize),
      });
      setMessage('Reservation request submitted (PENDING). You will be notified when the owner confirms/rejects.');
      
      // Reset form
      setDate('');
      setTime('');
      setParty(2);
    } catch (err) {
      setError(err.message || 'Failed to submit reservation');
    }
  };

  // Calculate min and max date for the date picker
  const today = new Date().toISOString().split('T')[0];
  const maxDate = new Date();
  maxDate.setMonth(maxDate.getMonth() + 3); // Allow reservations up to 3 months in advance
  const maxDateString = maxDate.toISOString().split('T')[0];

  if (loading) return <div className="max-w-4xl mx-auto p-4"><p>Loading restaurant details...</p></div>;
  if (!restaurant) return <div className="max-w-4xl mx-auto p-4"><p>Restaurant not found.</p></div>;

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      {/* Restaurant Details */}
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">{restaurant.name}</h2>
        <p className="text-gray-600 mb-2">{restaurant.address}</p>
        <p className="text-gray-700 mb-2">Cuisine: {restaurant.cuisine}</p>
        <p className="text-sm text-gray-500">
          Hours: {restaurant.openingTime} - {restaurant.closingTime}
        </p>
        {restaurant.description && (
          <p className="mt-3 text-gray-700">{restaurant.description}</p>
        )}
      </div>

      {/* Reservation Form */}
      <form onSubmit={submit} className="space-y-4 rounded-2xl border bg-white p-6 shadow-sm">
        <h3 className="text-xl font-semibold text-gray-900">Book a table</h3>
        
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date
            </label>
            <input
              type="date"
              className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={reservationDate}
              min={today}
              max={maxDateString}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Time
            </label>
            <input
              type="time"
              className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={reservationTime}
              onChange={(e) => setTime(e.target.value)}
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Party Size
            </label>
            <input
              type="number"
              className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="1"
              max="20"
              value={partySize}
              onChange={(e) => setParty(e.target.value)}
              required
            />
          </div>
        </div>

        {/* Messages */}
        {message && (
          <div className="rounded-lg bg-green-100 p-3 text-green-700 border border-green-200">
            {message}
          </div>
        )}
        {error && (
          <div className="rounded-lg bg-red-100 p-3 text-red-700 border border-red-200">
            {error}
          </div>
        )}

        <button
          type="submit"
          className="w-full md:w-auto rounded-xl bg-gray-900 px-6 py-3 text-white font-medium hover:bg-gray-800 transition-colors"
        >
          Request Reservation
        </button>
      </form>
    </div>
  );
}