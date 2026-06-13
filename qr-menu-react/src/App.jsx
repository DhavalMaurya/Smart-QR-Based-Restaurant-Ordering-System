import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Pages
import Home from './pages/Home';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import ForgotPassword from './pages/auth/ForgotPassword';
import ResetPassword from './pages/auth/ResetPassword';
import EmailVerify from './pages/auth/EmailVerify';

// Customer Facing Pages
import CustomerMenu from './pages/menu/Menu';
import SessionEndedPage from './pages/SessionEndedPage';
import NotFoundPage from './pages/NotFoundPage';

// Dashboard Pages
import DashboardLayout from './pages/dashboard/DashboardLayout';
import Dashboard from './pages/dashboard/Dashboard';
import Menu from './pages/dashboard/Menu';
import Orders from './pages/dashboard/Orders';
import Tables from './pages/dashboard/Tables';
import QrCode from './pages/dashboard/QrCode';
import Settings from './pages/dashboard/Settings';
import RestaurantRegistration from './pages/dashboard/RestaurantRegistration';

// Route Guards
import ProtectedRoute from './components/guards/ProtectedRoute';
import RestaurantRoute from './components/guards/RestaurantRoute';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes — Customer Menu */}
        <Route path="/" element={<Home />} />
        <Route path="/menu/:restaurantId/table/:tableNumber" element={<CustomerMenu />} />
        <Route path="/menu/:restaurantId/takeaway" element={<CustomerMenu />} />
        <Route path="/session-ended" element={<SessionEndedPage />} />

        {/* Auth Routes */}
        <Route path="/auth/login" element={<Login />} />
        <Route path="/auth/signup" element={<Signup />} />
        <Route path="/auth/forgot-password" element={<ForgotPassword />} />
        <Route path="/auth/reset-password" element={<ResetPassword />} />
        <Route path="/auth/email-verify" element={<EmailVerify />} />

        {/* Dashboard — requires login */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardLayout />}>

            {/* Index redirects to orders — the first thing an owner needs to see */}
            <Route index element={<Navigate to="/dashboard/orders" replace />} />
            <Route path="register-restaurant" element={<RestaurantRegistration />} />

            {/* Requires a registered restaurant — redirects to /dashboard if not */}
            <Route element={<RestaurantRoute />}>
              <Route path="menu" element={<Menu />} />
              <Route path="tables" element={<Tables />} />
              <Route path="orders" element={<Orders />} />
              <Route path="qr-code" element={<QrCode />} />
              <Route path="settings" element={<Settings />} />
              <Route path="analytics" element={<Dashboard />} />
            </Route>

          </Route>
        </Route>

        {/* 404 — catch all unmatched routes */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </Router>
  );
}

export default App;
