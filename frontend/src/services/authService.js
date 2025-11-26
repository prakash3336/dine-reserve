// services/authService.js
import axios from 'axios';

const BASE_URL = 'http://localhost:8081';

const login = async (credentials) => {
  try {
    const response = await axios.post(`${BASE_URL}/api/auth/login`, credentials, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
      error.response?.data ||
      'Login failed'
    );
  }
};

const register = async ({ name, email, password, role }) => {
  try {
    const endpoint =
      role === 'OWNER'
        ? `${BASE_URL}/api/auth/register-owner`
        : `${BASE_URL}/api/auth/register`;

    const response = await axios.post(
      endpoint,
      { name, email, password, role },
      {
        headers: {
          'Content-Type': 'application/json',
        }
      }
    );
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
      error.response?.data ||
      'Registration failed'
    );
  }
};


const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

const isAuthenticated = () => {
  const token = localStorage.getItem('token');
  return !!token;
};

const getCurrentUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

const authService = {
  login,
  register,
  logout,
  isAuthenticated,
  getCurrentUser
};

export default authService;