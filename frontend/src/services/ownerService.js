// // src/context/AuthContext.jsx (Updated to handle owner redirect)
// import { createContext, useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import authService from '../services/authService';

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const storedUser = localStorage.getItem('user');
//     if (storedUser) {
//       setUser(JSON.parse(storedUser));
//     }
//   }, []);

//   const logincall = async (email, password) => {
//     try {
//       const { user, token } = await authService.login({ email, password });
//       setUser(user);
//       localStorage.setItem('user', JSON.stringify(user));
//       localStorage.setItem('token', token);
//       // Redirect based on role
//       if (user.role === 'OWNER') navigate('/owner-dashboard');
//       else if (user.role === 'CUSTOMER') navigate('/customer-dashboard');
//       else if (user.role === 'ADMIN') navigate('/admin-dashboard');
//       else navigate('/');
//       return true;
//     } catch (error) {
//       console.error('Login error:', error);
//       return false;
//     }
//   };

//   const registercall = async (name, email, password) => {
//     try {
//       const user = await authService.register({ name, email, password, role: 'CUSTOMER' });
//       return true;
//     } catch (error) {
//       console.error('Registration error:', error);
//       return false;
//     }
//   };

//   const logout = () => {
//     setUser(null);
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//     navigate('/');
//   };

//   return (
//     <AuthContext.Provider value={{ user, logincall, registercall, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };