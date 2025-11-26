import axios from 'axios';

const BASE_URL = 'http://localhost:8081';

// Helper: get token + headers
function getAuthHeaders() {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    // ...(token && { Authorization: token }) // if raw token only
    ...(token && { Authorization: `Bearer ${token}` }) // if backend expects Bearer
  };
}