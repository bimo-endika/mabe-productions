import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Company Pages
import HomePage from './pages/company/HomePage';

// Product Pages
import ProductDetail from './pages/products/ProductDetail';

// Portal Pages
import LoginPage from './pages/portal/LoginPage';
import CustomerDashboard from './pages/portal/CustomerDashboard';
import AdminDashboard from './pages/portal/AdminDashboard';
import OrderPage from './pages/portal/OrderPage';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Navbar />
        <main>
          <Routes>
            {/* Company Profile Routes */}
            <Route path="/" element={<HomePage />} />

            {/* Product Routes */}
            <Route path="/hasil-karya" element={<Navigate to="/hasil-karya/media-bahasa-inggris" replace />} />
            <Route path="/hasil-karya/:slug" element={<ProductDetail />} />

            {/* Portal Routes */}
            <Route path="/login" element={<LoginPage />} />

            {/* Protected Customer Dashboard */}
            <Route
              path="/dashboard/*"
              element={
                <ProtectedRoute allowedRoles={['customer', 'admin']}>
                  <CustomerDashboard />
                </ProtectedRoute>
              }
            />

            {/* Protected Admin Dashboard */}
            <Route
              path="/admin/*"
              element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            {/* Protected Customer Dashboard */}
            <Route
              path="/pesan/*"
              element={
                <ProtectedRoute allowedRoles={['customer', 'admin']}>
                  <OrderPage />
                </ProtectedRoute>
              }
            />

            {/* Redirect /dashboard to /dashboard (overview tab) */}
            <Route path="/dashboard" element={<Navigate to="/dashboard" replace />} />
            <Route path="/admin" element={<Navigate to="/admin" replace />} />

            {/* Catch-all redirect to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </AuthProvider>
    </BrowserRouter>
  );
}