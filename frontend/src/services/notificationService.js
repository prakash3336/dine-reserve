import axios from 'axios';

const BASE_URL = 'http://localhost:8081';

function getAuthHeaders() {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` })
  };
}

export async function getNotifications(userId) {
  try {
    const response = await axios.get(`${BASE_URL}/api/notifications/user/${userId}`, {
      headers: getAuthHeaders()
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching notifications:', error);
    return [];
  }
}

export async function markRead(id) {
  try {
    const response = await axios.put(`${BASE_URL}/api/notifications/${id}/read`, {}, {
      headers: getAuthHeaders()
    });
    return response.data;
  } catch (error) {
    console.error('Error marking notification as read:', error);
    throw new Error(
      error.response?.data?.message || 
      error.response?.data || 
      'Failed to mark notification as read'
    );
  }
}

// Export as a named object for convenience
const notificationService = {
  getNotifications,
  markRead
};

export default notificationService;