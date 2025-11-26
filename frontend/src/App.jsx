import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import ForgotPassword from './pages/ForgotPassword.jsx';
import Restaurants from './pages/Restaurants.jsx';
import RestaurantDetail from './pages/RestaurantDetail.jsx';
import CustomerDashboard from './pages/CustomerDashboard.jsx';
import OwnerDashboard from './pages/OwnerDashboard.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import ManageTables from './pages/ManageTables.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import RoleGuard from './components/RoleGuard.jsx';
import { AuthContext } from './context/AuthContext';
import RestaurantForm from './components/RestaurantForm.jsx';

function App() {
  const location = useLocation();
  const { user } = useContext(AuthContext);

  // Hide navbar on login/register/forgot-password
  const hideNavbar =
    location.pathname === '/login' ||
    location.pathname === '/register' ||
    location.pathname === '/forgot-password';

  return (
    <div className="min-h-screen bg-gray-100">
      {!hideNavbar && <Navbar />}
      <Routes>
        {/* Default route */}
        <Route path="/" element={user ? <Navigate to="/home" /> : <Navigate to="/login" />} />

        {/* Public routes */}
        <Route path="/login" element={user ? <Navigate to="/home" /> : <Login />} />
        <Route path="/register" element={user ? <Navigate to="/home" /> : <Register />} />
        <Route path="/forgot-password" element={user ? <Navigate to="/home" /> : <ForgotPassword />} />

        {/* Protected routes */}
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route
          path="/restaurants"
          element={
            <ProtectedRoute>
              <Restaurants />
            </ProtectedRoute>
          }
        />
        <Route
          path="/restaurants/:id"
          element={
            <ProtectedRoute>
              <RestaurantDetail />
            </ProtectedRoute>
          }
        />
        <Route
          path="/customer-dashboard"
          element={
            <ProtectedRoute>
              <RoleGuard allowedRoles={['CUSTOMER']}>
                <CustomerDashboard />
              </RoleGuard>
            </ProtectedRoute>
          }
        />
        <Route
          path="/owner-dashboard"
          element={
            <ProtectedRoute>
              <RoleGuard allowedRoles={['OWNER']}>
                <OwnerDashboard />
              </RoleGuard>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute>
              <RoleGuard allowedRoles={['ADMIN']}>
                <AdminDashboard />
              </RoleGuard>
            </ProtectedRoute>
          }
        />
        <Route
          path="/manage-tables"
          element={
            <ProtectedRoute>
              <RoleGuard allowedRoles={['OWNER']}>
                <ManageTables />
              </RoleGuard>
            </ProtectedRoute>
          }
        />
       <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <RoleGuard allowedRoles={['CUSTOMER', 'OWNER', 'ADMIN']}>
                <ProfilePage />
              </RoleGuard>
            </ProtectedRoute>
          }
        />
        <Route
          path="/owner/restaurants/new"
          element={
            <ProtectedRoute>
              <RoleGuard allowedRoles={['OWNER']}>
                <RestaurantForm />
              </RoleGuard>
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
