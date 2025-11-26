import React, { useState, useEffect } from 'react';

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState('personal');
  const [userData, setUserData] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    address: '123 Main St, New York, NY 10001',
    birthday: '1990-01-15',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80',
    preferences: {
      notifications: true,
      newsletter: false,
      smsAlerts: true,
      theme: 'light',
      language: 'english'
    },
    dietaryRestrictions: []
  });

  const [reservations, setReservations] = useState([
    {
      id: 1,
      restaurant: 'La Bella Vita',
      date: '2023-06-15',
      time: '19:30',
      partySize: 4,
      status: 'completed',
      rating: 4,
      cuisine: 'Italian',
      specialRequests: 'Window seating preferred'
    },
    {
      id: 2,
      restaurant: 'Ocean Blue',
      date: '2023-06-20',
      time: '20:00',
      partySize: 2,
      status: 'confirmed',
      rating: null,
      cuisine: 'Seafood',
      specialRequests: 'Allergies: Shellfish'
    },
    {
      id: 3,
      restaurant: 'Spice Garden',
      date: '2023-06-25',
      time: '18:00',
      partySize: 6,
      status: 'pending',
      rating: null,
      cuisine: 'Indian',
      specialRequests: 'Mild spice level'
    }
  ]);

  const [favoriteRestaurants, setFavoriteRestaurants] = useState([
    {
      id: 1,
      name: 'La Bella Vita',
      cuisine: 'Italian',
      visits: 5,
      lastVisit: '2023-06-15'
    },
    {
      id: 2,
      name: 'Ocean Blue',
      cuisine: 'Seafood',
      visits: 3,
      lastVisit: '2023-05-22'
    },
    {
      id: 3,
      name: 'Spice Garden',
      cuisine: 'Indian',
      visits: 2,
      lastVisit: '2023-04-10'
    }
  ]);

  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({ ...userData });
  const [showAvatarModal, setShowAvatarModal] = useState(false);
  const [avatarUpload, setAvatarUpload] = useState('');
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [dietaryOptions] = useState([
    'Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free', 'Nut Allergy', 'Kosher', 'Halal'
  ]);

  useEffect(() => {
    setFormData({ ...userData });
  }, [userData]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        preferences: {
          ...prev.preferences,
          [name]: checked
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleDietaryChange = (restriction) => {
    setFormData(prev => {
      const restrictions = [...prev.dietaryRestrictions];
      const index = restrictions.indexOf(restriction);
      
      if (index > -1) {
        restrictions.splice(index, 1);
      } else {
        restrictions.push(restriction);
      }
      
      return {
        ...prev,
        dietaryRestrictions: restrictions
      };
    });
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSavePassword = () => {
    // Add password validation and API call here
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      alert("New passwords don't match!");
      return;
    }
    
    alert("Password updated successfully!");
    setPasswordForm({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
    setShowPasswordForm(false);
  };

  const handleSave = () => {
    setUserData(formData);
    setEditMode(false);
  };

  const handleCancel = () => {
    setFormData(userData);
    setEditMode(false);
  };

  const handleRateReservation = (id, rating) => {
    const updatedReservations = reservations.map(reservation => 
      reservation.id === id ? { ...reservation, rating } : reservation
    );
    setReservations(updatedReservations);
  };

  const handleCancelReservation = (id) => {
    const updatedReservations = reservations.map(reservation => 
      reservation.id === id ? { ...reservation, status: 'cancelled' } : reservation
    );
    setReservations(updatedReservations);
  };

  const handleAvatarUpload = () => {
    if (avatarUpload) {
      setUserData(prev => ({
        ...prev,
        avatar: avatarUpload
      }));
      setFormData(prev => ({
        ...prev,
        avatar: avatarUpload
      }));
    }
    setShowAvatarModal(false);
    setAvatarUpload('');
  };

  const renderPersonalInfo = () => (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center mb-6">
        <div className="relative">
          <img 
            src={formData.avatar} 
            alt="Profile" 
            className="w-24 h-24 rounded-full object-cover mr-6"
          />
          {editMode && (
            <button 
              onClick={() => setShowAvatarModal(true)}
              className="absolute bottom-0 right-6 bg-primary text-white p-1 rounded-full hover:bg-opacity-90 transition"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4 5a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2h-1.586a1 1 0 01-.707-.293l-1.121-1.121A2 2 0 0011.172 3H8.828a2 2 0 00-1.414.586L6.293 4.707A1 1 0 015.586 5H4zm6 9a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
              </svg>
            </button>
          )}
        </div>
        <div>
          <h2 className="text-2xl font-bold">{formData.name}</h2>
          <p className="text-gray-600">Member since January 2023</p>
          <p className="text-gray-600">{reservations.length} reservations • {favoriteRestaurants.length} favorites</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
          {editMode ? (
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full p-2 border border-gray-300 rounded-md"
            />
          ) : (
            <p className="p-2 bg-gray-50 rounded-md">{userData.name}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
          {editMode ? (
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full p-2 border border-gray-300 rounded-md"
            />
          ) : (
            <p className="p-2 bg-gray-50 rounded-md">{userData.email}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
          {editMode ? (
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              className="w-full p-2 border border-gray-300 rounded-md"
            />
          ) : (
            <p className="p-2 bg-gray-50 rounded-md">{userData.phone}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Birthday</label>
          {editMode ? (
            <input
              type="date"
              name="birthday"
              value={formData.birthday}
              onChange={handleInputChange}
              className="w-full p-2 border border-gray-300 rounded-md"
            />
          ) : (
            <p className="p-2 bg-gray-50 rounded-md">{new Date(userData.birthday).toLocaleDateString()}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
          {editMode ? (
            <textarea
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              className="w-full p-2 border border-gray-300 rounded-md"
              rows="2"
            />
          ) : (
            <p className="p-2 bg-gray-50 rounded-md">{userData.address}</p>
          )}
        </div>

        {editMode && (
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Dietary Restrictions</label>
            <div className="flex flex-wrap gap-2">
              {dietaryOptions.map(option => (
                <label key={option} className="flex items-center space-x-1 bg-gray-100 px-3 py-1 rounded-full">
                  <input
                    type="checkbox"
                    checked={formData.dietaryRestrictions.includes(option)}
                    onChange={() => handleDietaryChange(option)}
                    className="rounded text-primary focus:ring-primary"
                  />
                  <span className="text-sm">{option}</span>
                </label>
              ))}
            </div>
          </div>
        )}
      </div>

      {!editMode && (
        <div className="mt-6">
          <button 
            onClick={() => setShowPasswordForm(true)}
            className="text-primary hover:text-primary-dark font-medium mr-4"
          >
            Change Password
          </button>
          <button 
            onClick={() => setEditMode(true)}
            className="bg-primary text-white px-4 py-2 rounded-md hover:bg-opacity-90 transition"
          >
            Edit Profile
          </button>
        </div>
      )}

      {editMode && (
        <div className="mt-6 flex space-x-4">
          <button 
            onClick={handleSave}
            className="bg-primary text-white px-4 py-2 rounded-md hover:bg-opacity-90 transition"
          >
            Save Changes
          </button>
          <button 
            onClick={handleCancel}
            className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300 transition"
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );

  const renderPreferences = () => (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-semibold mb-4">Notification Preferences</h3>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-medium">Email Notifications</h4>
            <p className="text-sm text-gray-600">Receive emails about your reservations</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              name="notifications"
              checked={formData.preferences.notifications}
              onChange={handleInputChange}
              className="sr-only peer"
              disabled={!editMode}
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
          </label>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-medium">Newsletter</h4>
            <p className="text-sm text-gray-600">Receive our monthly newsletter</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              name="newsletter"
              checked={formData.preferences.newsletter}
              onChange={handleInputChange}
              className="sr-only peer"
              disabled={!editMode}
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
          </label>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-medium">SMS Alerts</h4>
            <p className="text-sm text-gray-600">Receive text messages about reservation updates</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              name="smsAlerts"
              checked={formData.preferences.smsAlerts}
              onChange={handleInputChange}
              className="sr-only peer"
              disabled={!editMode}
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
          </label>
        </div>
      </div>

      <h3 className="text-xl font-semibold mt-8 mb-4">App Preferences</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Theme</label>
          <select 
            name="theme"
            value={formData.preferences.theme}
            onChange={handleInputChange}
            disabled={!editMode}
            className="w-full p-2 border border-gray-300 rounded-md bg-white"
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="system">System Default</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Language</label>
          <select 
            name="language"
            value={formData.preferences.language}
            onChange={handleInputChange}
            disabled={!editMode}
            className="w-full p-2 border border-gray-300 rounded-md bg-white"
          >
            <option value="english">English</option>
            <option value="spanish">Spanish</option>
            <option value="french">French</option>
            <option value="german">German</option>
          </select>
        </div>
      </div>

      {editMode && (
        <div className="mt-6 flex space-x-4">
          <button 
            onClick={handleSave}
            className="bg-primary text-white px-4 py-2 rounded-md hover:bg-opacity-90 transition"
          >
            Save Preferences
          </button>
          <button 
            onClick={handleCancel}
            className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300 transition"
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );

  const renderReservations = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-semibold mb-4">Reservation History</h3>
        
        {reservations.length === 0 ? (
          <p className="text-gray-600">You don't have any reservations yet.</p>
        ) : (
          <div className="space-y-4">
            {reservations.map(reservation => (
              <div key={reservation.id} className="border border-gray-200 rounded-lg p-4 reservation-item hover:shadow-md transition">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <h4 className="font-medium text-lg">{reservation.restaurant}</h4>
                      <span className="ml-2 text-sm bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                        {reservation.cuisine}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-1">
                      {reservation.date} at {reservation.time} for {reservation.partySize} people
                    </p>
                    {reservation.specialRequests && (
                      <p className="text-sm text-gray-600 mb-2">
                        <span className="font-medium">Special Requests:</span> {reservation.specialRequests}
                      </p>
                    )}
                    <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                      reservation.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                      reservation.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      reservation.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {reservation.status.charAt(0).toUpperCase() + reservation.status.slice(1)}
                    </span>
                  </div>
                  
                  <div className="flex flex-col items-end space-y-2">
                    {reservation.status === 'pending' && (
                      <button 
                        onClick={() => handleCancelReservation(reservation.id)}
                        className="text-red-600 hover:text-red-800 text-sm font-medium px-3 py-1 bg-red-50 rounded-md"
                      >
                        Cancel Reservation
                      </button>
                    )}
                    
                    {reservation.status === 'confirmed' && (
                      <button className="text-primary hover:text-primary-dark text-sm font-medium px-3 py-1 bg-blue-50 rounded-md">
                        View Details
                      </button>
                    )}
                    
                    {reservation.status === 'completed' && !reservation.rating && (
                      <div className="flex flex-col items-end">
                        <span className="text-sm mb-1">Rate your experience:</span>
                        <div className="flex">
                          {[1, 2, 3, 4, 5].map(star => (
                            <button 
                              key={star}
                              onClick={() => handleRateReservation(reservation.id, star)}
                              className="text-gray-300 hover:text-yellow-400 text-lg"
                            >
                              ⭐
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {reservation.rating && (
                      <div className="flex items-center">
                        <span className="text-sm mr-2">Your rating:</span>
                        <span className="text-yellow-400">
                          {'⭐'.repeat(reservation.rating)}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-semibold mb-4">Favorite Restaurants</h3>
        
        {favoriteRestaurants.length === 0 ? (
          <p className="text-gray-600">You don't have any favorite restaurants yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {favoriteRestaurants.map(restaurant => (
              <div key={restaurant.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                <h4 className="font-medium text-lg">{restaurant.name}</h4>
                <p className="text-sm text-gray-600 mb-2">{restaurant.cuisine}</p>
                <div className="flex justify-between text-sm text-gray-500">
                  <span>{restaurant.visits} visits</span>
                  <span>Last: {restaurant.lastVisit}</span>
                </div>
                <button className="mt-3 w-full bg-primary text-white py-1.5 rounded-md text-sm hover:bg-opacity-90 transition">
                  Reserve Again
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <span className="text-primary font-bold text-2xl">ReservEats</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-dark hover:text-primary font-medium">Home</a>
              <a href="#" className="text-dark hover:text-primary font-medium">Restaurants</a>
              <a href="#" className="text-dark hover:text-primary font-medium">My Reservations</a>
              <a href="#" className="text-primary font-medium">Profile</a>
            </div>
            <div className="flex items-center space-x-4">
              <button className="bg-white text-primary border border-primary px-4 py-2 rounded-lg font-medium hover:bg-primary hover:text-white transition">Log Out</button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-8">User Profile</h1>
        
        {/* Tabs */}
        <div className="border-b border-gray-200 mb-6">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab('personal')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'personal' 
                  ? 'border-primary text-primary' 
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Personal Information
            </button>
            <button
              onClick={() => setActiveTab('reservations')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'reservations' 
                  ? 'border-primary text-primary' 
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              My Reservations
            </button>
            <button
              onClick={() => setActiveTab('preferences')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'preferences' 
                  ? 'border-primary text-primary' 
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Preferences
            </button>
          </nav>
        </div>
        
        {/* Tab Content */}
        <div>
          {activeTab === 'personal' && renderPersonalInfo()}
          {activeTab === 'reservations' && renderReservations()}
          {activeTab === 'preferences' && renderPreferences()}
        </div>
      </div>

      {/* Avatar Upload Modal */}
      {showAvatarModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-xl font-semibold mb-4">Change Profile Picture</h3>
            <input
              type="text"
              placeholder="Paste image URL"
              value={avatarUpload}
              onChange={(e) => setAvatarUpload(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md mb-4"
            />
            <div className="flex justify-end space-x-3">
              <button 
                onClick={() => setShowAvatarModal(false)}
                className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300 transition"
              >
                Cancel
              </button>
              <button 
                onClick={handleAvatarUpload}
                className="bg-primary text-white px-4 py-2 rounded-md hover:bg-opacity-90 transition"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Password Change Modal */}
      {showPasswordForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-xl font-semibold mb-4">Change Password</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
                <input
                  type="password"
                  name="currentPassword"
                  value={passwordForm.currentPassword}
                  onChange={handlePasswordChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                <input
                  type="password"
                  name="newPassword"
                  value={passwordForm.newPassword}
                  onChange={handlePasswordChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={passwordForm.confirmPassword}
                  onChange={handlePasswordChange}
                  className="w-full p-2 border border-gray-300 rounded-md"
                />
              </div>
            </div>
            <div className="flex justify-end space-x-3 mt-6">
              <button 
                onClick={() => setShowPasswordForm(false)}
                className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300 transition"
              >
                Cancel
              </button>
              <button 
                onClick={handleSavePassword}
                className="bg-primary text-white px-4 py-2 rounded-md hover:bg-opacity-90 transition"
              >
                Update Password
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;