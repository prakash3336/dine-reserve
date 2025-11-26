// services/restaurantService.js
import axios from 'axios';

const BASE_URL = 'http://localhost:8081';

function getAuthHeaders() {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` })
  };
}

export async function getAll() {
  try {
    const response = await axios.get(`${BASE_URL}/api/restaurants`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching restaurants:', error);
    throw error;
  }
}

export async function getById(id) {
  try {
    const response = await axios.get(`${BASE_URL}/api/restaurants/${id}`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error(`Error fetching restaurant ${id}:`, error);
    throw error;
  }
}

export async function createOwnerRestaurant(payload) {
  try {
    const response = await axios.post(`${BASE_URL}/api/restaurants/owner`, payload, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error('Error creating restaurant:', error);
    throw error;
  }
}

export async function updateRestaurant(id, payload) {
  try {
    // Convert time strings to proper format for backend
    const formattedPayload = {
      ...payload,
      openingTimeStr: payload.openingTime,
      closingTimeStr: payload.closingTime
    };
    
    const response = await axios.put(`${BASE_URL}/api/restaurants/${id}`, formattedPayload, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error(`Error updating restaurant ${id}:`, error);
    throw error;
  }
}

export async function deleteRestaurant(id) {
  try {
    const response = await axios.delete(`${BASE_URL}/api/restaurants/${id}`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error(`Error deleting restaurant ${id}:`, error);
    throw error;
  }
}

export async function getOwnerRestaurants() {
  try {
    const response = await axios.get(`${BASE_URL}/api/restaurants/owner`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching owner restaurants:', error);
    throw error;
  }
}

export async function updateOwnerRestaurant(id, payload) {
  try {
    // Convert time strings to proper format for backend
    const formattedPayload = {
      ...payload,
      openingTimeStr: payload.openingTime,
      closingTimeStr: payload.closingTime
    };
    
    const response = await axios.put(`${BASE_URL}/api/restaurants/owner/${id}`, formattedPayload, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error(`Error updating owner restaurant ${id}:`, error);
    throw error;
  }
}

export async function deleteOwnerRestaurant(id) {
  try {
    const response = await axios.delete(`${BASE_URL}/api/restaurants/owner/${id}`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error(`Error deleting owner restaurant ${id}:`, error);
    throw error;
  }
}

export async function getTables(restaurantId) {
  try {
    const response = await axios.get(`${BASE_URL}/api/restaurants/${restaurantId}/tables`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error(`Error fetching tables for restaurant ${restaurantId}:`, error);
    throw error;
  }
}

export async function createTable(restaurantId, payload) {
  try {
    const response = await axios.post(
      `${BASE_URL}/api/restaurants/${restaurantId}/tables`,
      payload,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (error) {
    console.error(`Error creating table for restaurant ${restaurantId}:`, error);
    throw error;
  }
}

export async function updateTable(restaurantId, tableId, payload) {
  try {
    const response = await axios.put(
      `${BASE_URL}/api/restaurants/${restaurantId}/tables/${tableId}`,
      payload,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (error) {
    console.error(`Error updating table ${tableId} in restaurant ${restaurantId}:`, error);
    throw error;
  }
}

export async function deleteTable(restaurantId, tableId) {
  try {
    const response = await axios.delete(
      `${BASE_URL}/api/restaurants/${restaurantId}/tables/${tableId}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (error) {
    console.error(`Error deleting table ${tableId} in restaurant ${restaurantId}:`, error);
    throw error;
  }
}

const restaurantService = {
  getAll,
  getById,
  createOwnerRestaurant,
  updateRestaurant,
  deleteRestaurant,
  getOwnerRestaurants,
  updateOwnerRestaurant,
  deleteOwnerRestaurant,
  getTables,
  createTable,
  updateTable,
  deleteTable
};

export default restaurantService;