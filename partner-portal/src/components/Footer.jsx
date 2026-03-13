export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <span className="text-white font-semibold">Partner Portal</span>
            </div>
            <p className="text-sm">
              Your exclusive partner hub for deal registration, resources, certifications, and business growth tools.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Partner Resources</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Partner Playbook</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Sales Materials</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Technical Docs</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Partner API</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Programs</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Certification Program</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Referral Rewards</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Co-Marketing</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Partner Tiers</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Partner Portal Demo. Auth0 Multi-Portal Routing Example.</p>
        </div>
      </div>
    </footer>
  );
}
