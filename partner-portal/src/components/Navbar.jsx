import { useAuth0 } from '@auth0/auth0-react';
import { Link, useLocation } from 'react-router-dom';

export function Navbar() {
  const { isAuthenticated, isLoading, loginWithRedirect, logout, user } = useAuth0();
  const location = useLocation();
  const customerPortalUrl = import.meta.env.VITE_CUSTOMER_PORTAL_URL || 'http://localhost:3001';

  const isActive = (path) => location.pathname === path;

  const handleSwitchPortal = () => {
    // Navigate to customer portal with switch flag - prevents default routing redirect
    window.location.href = `${customerPortalUrl}?switch=true`;
  };

  return (
    <nav className="bg-gradient-to-r from-emerald-600 to-teal-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <span className="text-white font-bold text-xl">Partner Portal</span>
            </Link>

            <div className="hidden md:flex ml-10 space-x-4">
              <Link
                to="/"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive('/')
                    ? 'bg-emerald-700 text-white'
                    : 'text-emerald-100 hover:bg-emerald-500 hover:text-white'
                }`}
              >
                Home
              </Link>
              {isAuthenticated && (
                <>
                  <Link
                    to="/dashboard"
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive('/dashboard')
                        ? 'bg-emerald-700 text-white'
                        : 'text-emerald-100 hover:bg-emerald-500 hover:text-white'
                    }`}
                  >
                    Dashboard
                  </Link>
                  <Link
                    to="/profile"
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive('/profile')
                        ? 'bg-emerald-700 text-white'
                        : 'text-emerald-100 hover:bg-emerald-500 hover:text-white'
                    }`}
                  >
                    Profile
                  </Link>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {isAuthenticated && (
              <button
                onClick={handleSwitchPortal}
                className="hidden md:inline-flex items-center px-3 py-1.5 border border-emerald-300 text-sm font-medium rounded-md text-emerald-100 hover:bg-emerald-500 hover:border-emerald-400 transition-colors"
              >
                <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
                Switch to Customer Portal
              </button>
            )}

            {isLoading ? (
              <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : isAuthenticated ? (
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  {user?.picture && (
                    <img
                      src={user.picture}
                      alt={user.name}
                      className="w-8 h-8 rounded-full border-2 border-white"
                    />
                  )}
                  <span className="text-white text-sm font-medium hidden lg:block">
                    {user?.name}
                  </span>
                </div>
                <button
                  onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
                  className="bg-white text-emerald-600 px-4 py-2 rounded-md text-sm font-medium hover:bg-emerald-50 transition-colors"
                >
                  Log Out
                </button>
              </div>
            ) : (
              <button
                onClick={() => loginWithRedirect()}
                className="bg-white text-emerald-600 px-4 py-2 rounded-md text-sm font-medium hover:bg-emerald-50 transition-colors"
              >
                Log In
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
