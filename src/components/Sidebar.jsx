import { Link, useLocation } from 'react-router-dom';

const Sidebar = ({ role = 'farmer' }) => {
  const location = useLocation();

  const farmerLinks = [
    { name: 'Dashboard', path: '/farmer-dashboard', icon: '📊' },
    { name: 'Add Crop', path: '/add-crop', icon: '🌾' },
    { name: 'My Crops', path: '/market', icon: '🏪' },
    { name: 'Gov Schemes', path: '/schemes', icon: '📋' },
    { name: 'Profile', path: '/profile', icon: '👤' },
  ];

  const buyerLinks = [
    { name: 'Dashboard', path: '/buyer-dashboard', icon: '📊' },
    { name: 'Browse Market', path: '/market', icon: '🏪' },
    { name: 'My Orders', path: '/orders', icon: '📦' },
    { name: 'Profile', path: '/profile', icon: '👤' },
  ];

  const links = role === 'farmer' ? farmerLinks : buyerLinks;

  return (
    <div className="w-64 bg-white shadow-lg h-[calc(100vh-4rem)] sticky top-16 overflow-y-auto">
      <div className="p-4">
        <h2 className="text-xl font-bold text-gray-800 mb-6 capitalize">
          {role} Panel
        </h2>
        <nav className="space-y-2">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                location.pathname === link.path
                  ? 'bg-primary-600 text-white shadow-md'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <span className="text-2xl">{link.icon}</span>
              <span>{link.name}</span>
            </Link>
          ))}
        </nav>
      </div>

      {/* Support Section */}
      <div className="p-4 mt-4 border-t border-gray-200">
        <div className="bg-primary-50 rounded-lg p-4">
          <h3 className="font-semibold text-primary-800 mb-2">Need Help?</h3>
          <p className="text-sm text-gray-600 mb-3">
            Contact our support team for assistance
          </p>
          <button className="w-full bg-primary-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors">
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
