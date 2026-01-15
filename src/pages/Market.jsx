import { useState } from 'react';
import Card from '../components/Card';

const Market = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['All', 'Vegetables', 'Fruits', 'Grains', 'Pulses', 'Spices'];

  const crops = [
    {
      id: 1,
      name: 'Fresh Tomatoes',
      farmer: 'Ramesh Kumar',
      category: 'Vegetables',
      price: 40,
      quantity: 500,
      unit: 'kg',
      location: 'Punjab',
      image: '🍅',
      rating: 4.5,
      organic: true,
    },
    {
      id: 2,
      name: 'Organic Wheat',
      farmer: 'Suresh Patel',
      category: 'Grains',
      price: 35,
      quantity: 1000,
      unit: 'kg',
      location: 'Haryana',
      image: '🌾',
      rating: 4.8,
      organic: true,
    },
    {
      id: 3,
      name: 'Fresh Potatoes',
      farmer: 'Vijay Singh',
      category: 'Vegetables',
      price: 25,
      quantity: 800,
      unit: 'kg',
      location: 'Uttar Pradesh',
      image: '🥔',
      rating: 4.3,
      organic: false,
    },
    {
      id: 4,
      name: 'Green Chillies',
      farmer: 'Mohan Reddy',
      category: 'Vegetables',
      price: 60,
      quantity: 200,
      unit: 'kg',
      location: 'Andhra Pradesh',
      image: '🌶️',
      rating: 4.6,
      organic: false,
    },
    {
      id: 5,
      name: 'Fresh Mangoes',
      farmer: 'Anil Verma',
      category: 'Fruits',
      price: 80,
      quantity: 300,
      unit: 'kg',
      location: 'Maharashtra',
      image: '🥭',
      rating: 4.9,
      organic: true,
    },
    {
      id: 6,
      name: 'Basmati Rice',
      farmer: 'Kuldeep Sharma',
      category: 'Grains',
      price: 120,
      quantity: 500,
      unit: 'kg',
      location: 'Punjab',
      image: '🍚',
      rating: 4.7,
      organic: false,
    },
    {
      id: 7,
      name: 'Fresh Onions',
      farmer: 'Rajesh Patil',
      category: 'Vegetables',
      price: 30,
      quantity: 600,
      unit: 'kg',
      location: 'Maharashtra',
      image: '🧅',
      rating: 4.4,
      organic: false,
    },
    {
      id: 8,
      name: 'Turmeric Powder',
      farmer: 'Lakshmi Naidu',
      category: 'Spices',
      price: 200,
      quantity: 100,
      unit: 'kg',
      location: 'Tamil Nadu',
      image: '🟡',
      rating: 4.8,
      organic: true,
    },
  ];

  const filteredCrops = crops.filter((crop) => {
    const matchesSearch = crop.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         crop.farmer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || 
                           crop.category.toLowerCase() === selectedCategory.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-4 md:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Crop Marketplace 🏪</h1>
          <p className="text-gray-600">Browse and purchase fresh produce directly from farmers</p>
        </div>

        {/* Search & Filter */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search Bar */}
            <div className="md:col-span-2">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search crops, farmers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input-field pl-12"
                />
                <svg
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="input-field"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat.toLowerCase()}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-4 text-sm text-gray-600">
            Showing {filteredCrops.length} crop{filteredCrops.length !== 1 ? 's' : ''}
          </div>
        </div>

        {/* Crops Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCrops.map((crop) => (
            <Card key={crop.id}>
              <div className="relative">
                {crop.organic && (
                  <div className="absolute top-0 right-0 bg-green-500 text-white text-xs px-2 py-1 rounded-bl-lg rounded-tr-lg font-semibold">
                    ORGANIC
                  </div>
                )}
                <div className="text-center mb-4">
                  <div className="text-6xl mb-3">{crop.image}</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{crop.name}</h3>
                  <p className="text-sm text-gray-600">by {crop.farmer}</p>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Price:</span>
                    <span className="font-semibold text-primary-600">₹{crop.price}/{crop.unit}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Available:</span>
                    <span className="font-semibold">{crop.quantity}{crop.unit}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Location:</span>
                    <span className="font-semibold">{crop.location}</span>
                  </div>
                  <div className="flex items-center justify-center space-x-1 pt-2">
                    <span className="text-yellow-500">⭐</span>
                    <span className="text-sm font-medium">{crop.rating}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 bg-primary-600 text-white py-2 rounded-lg font-medium hover:bg-primary-700 transition-colors text-sm">
                    Buy Now
                  </button>
                  <button className="px-4 border-2 border-primary-600 text-primary-600 rounded-lg font-medium hover:bg-primary-50 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredCrops.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No crops found</h3>
            <p className="text-gray-600">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Market;
