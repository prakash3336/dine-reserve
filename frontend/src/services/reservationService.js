// services/reservationService.js
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8081';

function getAuthHeaders() {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` })
  };
}

export async function create(payload) {
  try {
    const response = await axios.post(`${API_BASE_URL}/api/reservations`, payload, {
      headers: getAuthHeaders()
    });
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
      error.response?.data ||
      'Failed to create reservation'
    );
  }
}

export async function getForCustomer() {
  try {
    const response = await axios.get(`${API_BASE_URL}/api/reservations/customer`, {
      headers: getAuthHeaders()
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching customer reservations:', error);
    return [];
  }
}

export async function getForOwner(restaurantId) {
  try {
    const response = await axios.get(
      `${API_BASE_URL}/api/reservations/owner?restaurantId=${restaurantId}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (error) {
    console.error('Error fetching owner reservations:', error);
    return [];
  }
}

export async function confirm(id) {
  try {
    const response = await axios.put(
      `${API_BASE_URL}/api/reservations/${id}/confirm`,
      {},
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
      error.response?.data ||
      'Failed to confirm reservation'
    );
  }
}

export async function reject(id, reason = 'Not available') {
  try {
    const response = await axios.put(
      `${API_BASE_URL}/api/reservations/${id}/reject`,
      { reason },
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
      error.response?.data ||
      'Failed to reject reservation'
    );
  }
}

export async function cancel(id) {
  try {
    const response = await axios.put(
      `${API_BASE_URL}/api/reservations/${id}/cancel`,
      {},
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
      error.response?.data ||
      'Failed to cancel reservation'
    );
  }
}

const reservationService = {
  create,
  getForCustomer,
  getForOwner,
  confirm,
  reject,
  cancel
};

export default reservationService;