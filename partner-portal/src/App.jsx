import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useAuth0 } from '@auth0/auth0-react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Profile } from './pages/Profile';
import { Dashboard } from './pages/Dashboard';

const CUSTOMER_PORTAL_URL = import.meta.env.VITE_CUSTOMER_PORTAL_URL || 'http://localhost:3001';

// Handle portal routing: org access denied, auto-login, switch, and default routing
function OrgAccessHandler() {
  const { loginWithRedirect, isAuthenticated, user } = useAuth0();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const error = params.get('error');
    const errorDescription = params.get('error_description');
    const autoLogin = params.get('auto_login');
    const isSwitch = params.get('switch');

    // If user is switching portals or auto-logging in, trigger login with portal_switch flag
    if (isSwitch === 'true' || autoLogin === 'true') {
      window.history.replaceState({}, '', '/');
      loginWithRedirect({
        authorizationParams: {
          portal_switch: 'true'
        }
      });
      return;
    }

    // If user got org access denied (single-org user on wrong portal), redirect to customer portal
    if (error === 'access_denied' && errorDescription?.includes('not part of the')) {
      window.location.href = `${CUSTOMER_PORTAL_URL}?auto_login=true`;
      return;
    }
  }, [loginWithRedirect]);

  // After authentication, check if user should be redirected to their default portal
  useEffect(() => {
    if (isAuthenticated && user) {
      const redirectTo = user['https://yourapp.com/redirect_to'];
      if (redirectTo) {
        // User's default portal is different - redirect them with auto_login
        window.location.href = `${redirectTo}?auto_login=true`;
      }
    }
  }, [isAuthenticated, user]);

  return null;
}

function ProtectedRoute({ children }) {
  const { isAuthenticated, isLoading, loginWithRedirect } = useAuth0();

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    loginWithRedirect();
    return null;
  }

  return children;
}

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <OrgAccessHandler />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
