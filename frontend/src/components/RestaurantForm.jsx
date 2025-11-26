import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import * as restaurantService from '../services/restaurantService';

function RestaurantForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    phoneNumber: '',
    cuisine: '',
    totalTables: 1,
    openingTime: '09:00',
    closingTime: '21:00',
    image: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [imageError, setImageError] = useState('');

  useEffect(() => {
    if (id) {
      setLoading(true);
      restaurantService
        .getById(id)
        .then((data) => {
          setFormData({
            name: data.name || '',
            address: data.address || '',
            phoneNumber: data.phoneNumber || '',
            cuisine: data.cuisine || '',
            totalTables: data.totalTables || 1,
            openingTime: data.openingTime || '09:00',
            closingTime: data.closingTime || '21:00',
            image: data.image || ''
          });
        })
        .catch(() => setError('Failed to load restaurant'))
        .finally(() => setLoading(false));
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    // Clear image error when image is changed
    if (name === 'image' && imageError) {
      setImageError('');
    }
  };

  const validateImage = (url) => {
    if (!url) return true; // Empty URL is allowed
    
    // Basic URL validation
    try {
      new URL(url);
      return true;
    } catch (e) {
      return false;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setImageError('');

    // Validate image URL
    if (formData.image && !validateImage(formData.image)) {
      setImageError('Please enter a valid image URL');
      return;
    }

    setLoading(true);

    const serviceCall = id
      ? restaurantService.updateOwnerRestaurant(id, formData)
      : restaurantService.createOwnerRestaurant(formData);
    
    serviceCall
      .then(() => navigate('/owner-dashboard'))
      .catch((error) => {
        setError(error.message || 'Failed to save restaurant');
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-gray-100 py-12 px-6">
      <div className="max-w-2xl w-full bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">
          {id ? '✏️ Edit Restaurant' : '🍴 Create Restaurant'}
        </h2>
        {error && <p className="text-red-500 mb-4 text-center">{error}</p>}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="col-span-2">
            <input 
              name="name" 
              value={formData.name} 
              onChange={handleChange} 
              placeholder="Restaurant Name"
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400" 
              required 
            />
          </div>
          
          <div className="col-span-2">
            <input 
              name="address" 
              value={formData.address} 
              onChange={handleChange} 
              placeholder="Address"
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400" 
              required 
            />
          </div>
          
          <input 
            name="phoneNumber" 
            value={formData.phoneNumber} 
            onChange={handleChange} 
            placeholder="Phone Number"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400" 
            required 
          />
          
          <input 
            name="cuisine" 
            value={formData.cuisine} 
            onChange={handleChange} 
            placeholder="Cuisine (e.g., Italian, Indian)"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400" 
            required 
          />
          
          <input 
            name="totalTables" 
            type="number" 
            value={formData.totalTables} 
            onChange={handleChange} 
            min="1"
            placeholder="Total Tables" 
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400" 
            required 
          />
          
          <input 
            name="openingTime" 
            type="time" 
            value={formData.openingTime} 
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400" 
            required 
          />
          
          <input 
            name="closingTime" 
            type="time" 
            value={formData.closingTime} 
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400" 
            required 
          />

          {/* Image upload */}
          <div className="col-span-2">
            <input 
              name="image" 
              type="url" 
              value={formData.image} 
              onChange={handleChange}
              placeholder="Image URL (optional)" 
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400" 
            />
            {imageError && <p className="text-red-500 text-sm mt-1">{imageError}</p>}
            <p className="text-sm text-gray-500 mt-1">
              Enter a valid image URL (e.g., https://example.com/image.jpg)
            </p>
          </div>

          {formData.image && validateImage(formData.image) && (
            <div className="col-span-2">
              <p className="text-sm font-medium mb-2">Image Preview:</p>
              <img 
                src={formData.image} 
                alt="Preview" 
                className="h-40 w-full object-cover rounded-lg border"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
          )}

          <button 
            type="submit" 
            disabled={loading}
            className="col-span-2 w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading ? 'Saving...' : id ? 'Update Restaurant' : 'Create Restaurant'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default RestaurantForm;