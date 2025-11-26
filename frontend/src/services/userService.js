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
    const response = await axios.get(`${BASE_URL}/api/users`, {
      headers: getAuthHeaders()
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching users:', error);
    throw new Error(
      error.response?.data?.message || 
      error.response?.data || 
      'Failed to fetch users'
    );
  }
}

export async function getById(id) {
  try {
    const response = await axios.get(`${BASE_URL}/api/users/${id}`, {
      headers: getAuthHeaders()
    });
    return response.data;
  } catch (error) {
    console.error(`Error fetching user ${id}:`, error);
    throw new Error(
      error.response?.data?.message || 
      error.response?.data || 
      `Failed to fetch user ${id}`
    );
  }
}

export async function update(id, payload) {
  try {
    const response = await axios.put(`${BASE_URL}/api/users/${id}`, payload, {
      headers: getAuthHeaders()
    });
    return response.data;
  } catch (error) {
    console.error(`Error updating user ${id}:`, error);
    throw new Error(
      error.response?.data?.message || 
      error.response?.data || 
      `Failed to update user ${id}`
    );
  }
}

// Optional admin metrics (server can implement)
export async function getAdminKpis() {
  try {
    const response = await axios.get(`${BASE_URL}/api/admin/kpis`, {
      headers: getAuthHeaders()
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching admin KPIs:', error);
    return null;
  }
}

// Export as a named object for convenience
const userService = {
  getAll,
  getById,
  update,
  getAdminKpis
};

export default userService;