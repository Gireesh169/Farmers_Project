import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Sidebar from '../components/Sidebar';

const FarmerDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const stats = [
    { label: 'Total Crops', value: '12', icon: '🌾', color: 'bg-green-500' },
    { label: 'Total Earnings', value: '₹45,600', icon: '💰', color: 'bg-yellow-500' },
    { label: 'Active Orders', value: '8', icon: '📦', color: 'bg-blue-500' },
    { label: 'Pending Orders', value: '3', icon: '⏳', color: 'bg-orange-500' },
  ];

  const quickActions = [
    {
      title: 'Add New Crop',
      description: 'List a new crop for sale',
      icon: '🌾',
      color: 'bg-primary-50 hover:bg-primary-100',
      path: '/add-crop',
    },
    {
      title: 'View Market',
      description: 'Browse crop listings',
      icon: '🏪',
      color: 'bg-blue-50 hover:bg-blue-100',
      path: '/market',
    },
    {
      title: 'Gov Schemes',
      description: 'Explore government schemes',
      icon: '📋',
      color: 'bg-purple-50 hover:bg-purple-100',
      path: '/schemes',
    },
    {
      title: 'My Profile',
      description: 'Update your information',
      icon: '👤',
      color: 'bg-pink-50 hover:bg-pink-100',
      path: '/profile',
    },
  ];

  const recentActivities = [
    { text: 'Tomatoes (50kg) sold to ABC Traders', time: '2 hours ago', type: 'success' },
    { text: 'New order received for Wheat (100kg)', time: '5 hours ago', type: 'info' },
    { text: 'Payment received ₹5,600', time: '1 day ago', type: 'success' },
    { text: 'Potatoes listing updated', time: '2 days ago', type: 'info' },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="farmer" />
      
      <div className="flex-1 p-4 md:p-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.name || 'Farmer'}! 🌾
          </h1>
          <p className="text-gray-600">Here's what's happening with your farm today</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} hover={false} className="border-l-4 border-primary-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-2xl md:text-3xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`${stat.color} w-12 h-12 rounded-full flex items-center justify-center text-2xl`}>
                  {stat.icon}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {quickActions.map((action, index) => (
              <Card
                key={index}
                onClick={() => navigate(action.path)}
                className={action.color}
              >
                <div className="text-center">
                  <div className="text-5xl mb-3">{action.icon}</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{action.title}</h3>
                  <p className="text-sm text-gray-600">{action.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Recent Activities & Tips */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activities */}
          <Card hover={false}>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activities</h2>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-start space-x-3 pb-3 border-b border-gray-100 last:border-0">
                  <div className={`mt-1 w-2 h-2 rounded-full ${activity.type === 'success' ? 'bg-green-500' : 'bg-blue-500'}`} />
                  <div className="flex-1">
                    <p className="text-gray-900 text-sm">{activity.text}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Farming Tips */}
          <Card hover={false} className="bg-gradient-to-br from-primary-50 to-primary-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4">🌱 Farming Tips</h2>
            <div className="space-y-3">
              <div className="bg-white rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">Weather Alert</h3>
                <p className="text-sm text-gray-600">Rainfall expected in 2 days. Plan your irrigation accordingly.</p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">Market Trend</h3>
                <p className="text-sm text-gray-600">Tomato prices up by 15% this week. Good time to sell!</p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">New Scheme Available</h3>
                <p className="text-sm text-gray-600">PM-KISAN: Check eligibility for ₹6,000 annual support.</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default FarmerDashboard;
