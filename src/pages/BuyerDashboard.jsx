import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Sidebar from '../components/Sidebar';

const BuyerDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const stats = [
    { label: 'Total Orders', value: '24', icon: '📦', color: 'bg-blue-500' },
    { label: 'Total Spent', value: '₹1,25,400', icon: '💳', color: 'bg-green-500' },
    { label: 'Active Orders', value: '5', icon: '🚚', color: 'bg-yellow-500' },
    { label: 'Saved Items', value: '12', icon: '❤️', color: 'bg-red-500' },
  ];

  const featuredCrops = [
    {
      name: 'Fresh Tomatoes',
      farmer: 'Ramesh Kumar',
      price: '₹40/kg',
      quantity: '500kg',
      image: '🍅',
      rating: 4.5,
    },
    {
      name: 'Organic Wheat',
      farmer: 'Suresh Patel',
      price: '₹35/kg',
      quantity: '1000kg',
      image: '🌾',
      rating: 4.8,
    },
    {
      name: 'Fresh Potatoes',
      farmer: 'Vijay Singh',
      price: '₹25/kg',
      quantity: '800kg',
      image: '🥔',
      rating: 4.3,
    },
    {
      name: 'Green Chillies',
      farmer: 'Mohan Reddy',
      price: '₹60/kg',
      quantity: '200kg',
      image: '🌶️',
      rating: 4.6,
    },
  ];

  const recentOrders = [
    { item: 'Tomatoes (50kg)', status: 'Delivered', date: 'Jan 10, 2026', amount: '₹2,000' },
    { item: 'Wheat (100kg)', status: 'In Transit', date: 'Jan 12, 2026', amount: '₹3,500' },
    { item: 'Potatoes (75kg)', status: 'Processing', date: 'Jan 14, 2026', amount: '₹1,875' },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered':
        return 'bg-green-100 text-green-800';
      case 'In Transit':
        return 'bg-blue-100 text-blue-800';
      case 'Processing':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="buyer" />
      
      <div className="flex-1 p-4 md:p-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.name || 'Buyer'}! 🛒
          </h1>
          <p className="text-gray-600">Discover fresh produce directly from farmers</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} hover={false} className="border-l-4 border-blue-500">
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

        {/* Featured Crops */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-gray-900">Featured Crops</h2>
            <button
              onClick={() => navigate('/market')}
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              View All →
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {featuredCrops.map((crop, index) => (
              <Card key={index}>
                <div className="text-center mb-4">
                  <div className="text-6xl mb-3">{crop.image}</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{crop.name}</h3>
                  <p className="text-sm text-gray-600">by {crop.farmer}</p>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Price:</span>
                    <span className="font-semibold text-primary-600">{crop.price}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Available:</span>
                    <span className="font-semibold">{crop.quantity}</span>
                  </div>
                  <div className="flex items-center justify-center space-x-1">
                    <span className="text-yellow-500">⭐</span>
                    <span className="text-sm font-medium">{crop.rating}</span>
                  </div>
                </div>
                <button className="w-full bg-primary-600 text-white py-2 rounded-lg font-medium hover:bg-primary-700 transition-colors">
                  View Details
                </button>
              </Card>
            ))}
          </div>
        </div>

        {/* Recent Orders */}
        <Card hover={false}>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Orders</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Item</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Date</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Amount</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm">{order.item}</td>
                    <td className="py-3 px-4 text-sm text-gray-600">{order.date}</td>
                    <td className="py-3 px-4 text-sm font-semibold">{order.amount}</td>
                    <td className="py-3 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default BuyerDashboard;
