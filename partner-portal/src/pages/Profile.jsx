import { useAuth0 } from '@auth0/auth0-react';

export function Profile() {
  const { user, isLoading } = useAuth0();

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // Extract custom claims if present
  const portalType = user?.['https://yourapp.com/portal_type'] || 'partner';
  const allowedPortals = user?.['https://yourapp.com/allowed_portals'] || ['partner'];
  const partnerTier = user?.['https://yourapp.com/partner_tier'] || 'Gold';

  return (
    <div className="flex-1 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Partner Profile</h1>

        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          {/* Profile Header */}
          <div className="bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-8">
            <div className="flex items-center space-x-6">
              {user?.picture ? (
                <img
                  src={user.picture}
                  alt={user.name}
                  className="w-24 h-24 rounded-full border-4 border-white shadow-lg"
                />
              ) : (
                <div className="w-24 h-24 rounded-full border-4 border-white shadow-lg bg-emerald-400 flex items-center justify-center">
                  <span className="text-4xl text-white font-bold">
                    {user?.name?.charAt(0) || '?'}
                  </span>
                </div>
              )}
              <div>
                <h2 className="text-2xl font-bold text-white">{user?.name}</h2>
                <p className="text-emerald-100">{user?.email}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-sm text-white">
                    Partner Account
                  </span>
                  <span className="inline-block px-3 py-1 bg-yellow-400 text-gray-900 rounded-full text-sm font-bold">
                    {partnerTier} Tier
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Details */}
          <div className="px-6 py-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Information</h3>
            <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 px-4 py-3 rounded-lg">
                <dt className="text-sm text-gray-500">Email</dt>
                <dd className="text-gray-900 font-medium">{user?.email || 'N/A'}</dd>
              </div>
              <div className="bg-gray-50 px-4 py-3 rounded-lg">
                <dt className="text-sm text-gray-500">Email Verified</dt>
                <dd className="text-gray-900 font-medium">
                  {user?.email_verified ? (
                    <span className="text-green-600 flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Verified
                    </span>
                  ) : (
                    <span className="text-yellow-600">Not Verified</span>
                  )}
                </dd>
              </div>
              <div className="bg-gray-50 px-4 py-3 rounded-lg">
                <dt className="text-sm text-gray-500">Nickname</dt>
                <dd className="text-gray-900 font-medium">{user?.nickname || 'N/A'}</dd>
              </div>
              <div className="bg-gray-50 px-4 py-3 rounded-lg">
                <dt className="text-sm text-gray-500">Last Updated</dt>
                <dd className="text-gray-900 font-medium">
                  {user?.updated_at ? new Date(user.updated_at).toLocaleDateString() : 'N/A'}
                </dd>
              </div>
            </dl>

            {/* Portal Access Section */}
            <h3 className="text-lg font-semibold text-gray-900 mt-8 mb-4">Portal Access</h3>
            <div className="bg-emerald-50 border border-emerald-100 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-emerald-900">Current Portal: Partner</p>
                  <p className="text-sm text-emerald-600">Portal Type: {portalType}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Access to:</p>
                  <div className="flex gap-2 mt-1">
                    {(Array.isArray(allowedPortals) ? allowedPortals : [allowedPortals]).map((portal) => (
                      <span
                        key={portal}
                        className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded text-xs font-medium"
                      >
                        {portal}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Certifications */}
            <h3 className="text-lg font-semibold text-gray-900 mt-8 mb-4">Certifications</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-emerald-50 rounded-lg p-4 text-center">
                <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-2">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="font-medium text-emerald-900">Sales Certified</p>
                <p className="text-xs text-emerald-600">Earned Jan 2025</p>
              </div>
              <div className="bg-gray-100 rounded-lg p-4 text-center opacity-60">
                <div className="w-12 h-12 bg-gray-400 rounded-full flex items-center justify-center mx-auto mb-2">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <p className="font-medium text-gray-600">Technical</p>
                <p className="text-xs text-gray-500">In Progress</p>
              </div>
              <div className="bg-gray-100 rounded-lg p-4 text-center opacity-60">
                <div className="w-12 h-12 bg-gray-400 rounded-full flex items-center justify-center mx-auto mb-2">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <p className="font-medium text-gray-600">Advanced</p>
                <p className="text-xs text-gray-500">Locked</p>
              </div>
            </div>

            {/* Raw User Data */}
            <h3 className="text-lg font-semibold text-gray-900 mt-8 mb-4">Raw User Data (Debug)</h3>
            <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
              <pre className="text-green-400 text-sm">
                {JSON.stringify(user, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
