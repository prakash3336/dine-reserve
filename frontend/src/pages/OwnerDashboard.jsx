import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as restaurantService from '../services/restaurantService';
import * as notificationService from '../services/notificationService';
import NotificationBell from '../components/NotificationBell';
import RestaurantCard from '../components/RestaurantCard';

function OwnerDashboard() {
  const [restaurants, setRestaurants] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [stats, setStats] = useState({
    totalRestaurants: 0,
    totalReservations: 0,
    pendingReservations: 0,
  });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterCuisine, setFilterCuisine] = useState('ALL');

  useEffect(() => {
    restaurantService.getAll().then((data) => {
      setRestaurants(data);
      setStats((prev) => ({ ...prev, totalRestaurants: data.length }));
    });

    notificationService.getNotifications().then(setNotifications);

    setStats((prev) => ({ ...prev, totalReservations: 50, pendingReservations: 10 }));

    setLoading(false);
  }, []);

  const handleDeleteRestaurant = (id) => {
    restaurantService.deleteOwnerRestaurant(id).then(() => {
      setRestaurants(restaurants.filter((r) => r.id !== id));
    });
  };

  if (loading) return <p className="text-center mt-10 text-gray-500">Loading Dashboard...</p>;

  const cuisines = ['ALL', ...new Set(restaurants.map(r => r.cuisine))];
  const filteredRestaurants = restaurants.filter(r =>
    (filterCuisine === 'ALL' || r.cuisine === filterCuisine) &&
    r.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen mt-20 bg-gradient-to-br from-gray-50 via-white to-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-4xl font-extrabold text-gray-800">🍽️ Owner Dashboard</h1>
          <div className="flex gap-4 items-center">
            <NotificationBell />
            <Link
              to="/owner/restaurants/new"
              className="bg-blue-600 text-white px-5 py-2 rounded-xl shadow hover:bg-blue-700 transition"
            >
              + Add Restaurant
            </Link>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition text-center">
            <h3 className="text-lg font-semibold text-gray-600">Total Restaurants</h3>
            <p className="text-4xl font-bold text-blue-600">{stats.totalRestaurants}</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition text-center">
            <h3 className="text-lg font-semibold text-gray-600">Total Reservations</h3>
            <p className="text-4xl font-bold text-green-600">{stats.totalReservations}</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition text-center">
            <h3 className="text-lg font-semibold text-gray-600">Pending Reservations</h3>
            <p className="text-4xl font-bold text-red-600">{stats.pendingReservations}</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
          <input
            type="text"
            placeholder="🔍 Search restaurants..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-1/2 px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-400"
          />
          <select
            value={filterCuisine}
            onChange={(e) => setFilterCuisine(e.target.value)}
            className="px-4 py-2 border rounded-xl focus:ring-2 focus:ring-blue-400"
          >
            {cuisines.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Restaurants Section */}
        <h2 className="text-2xl font-bold mb-6">🏨 My Restaurants</h2>
        {filteredRestaurants.length === 0 ? (
          <p className="text-gray-600">No restaurants found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredRestaurants.map((restaurant) => (
              <div
                key={restaurant.id}
                className="bg-white rounded-2xl shadow hover:shadow-xl transition overflow-hidden"
              >
                <RestaurantCard restaurant={restaurant} />
                <div className="flex gap-4 px-4 py-3 border-t text-sm font-medium">
                  <Link
                    to={`/owner/restaurants/${restaurant.id}/edit`}
                    className="text-blue-600 hover:underline"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDeleteRestaurant(restaurant.id)}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                  <Link
                    to={`/owner/restaurants/${restaurant.id}/tables/new`}
                    className="text-green-600 hover:underline"
                  >
                    + Table
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default OwnerDashboard;
