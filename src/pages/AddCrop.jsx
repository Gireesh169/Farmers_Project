import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

const AddCrop = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    cropName: '',
    category: '',
    quantity: '',
    unit: 'kg',
    price: '',
    description: '',
    harvestDate: '',
    location: '',
  });
  const [success, setSuccess] = useState(false);

  const categories = [
    'Vegetables',
    'Fruits',
    'Grains',
    'Pulses',
    'Spices',
    'Others',
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Mock API call - in real app, send to backend
    console.log('Crop data:', formData);
    
    setSuccess(true);
    setTimeout(() => {
      navigate('/farmer-dashboard');
    }, 2000);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar role="farmer" />
      
      <div className="flex-1 p-4 md:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Add New Crop 🌾</h1>
          <p className="text-gray-600">List your crop for sale on the marketplace</p>
        </div>

        {/* Form */}
        <div className="max-w-3xl">
          <div className="bg-white rounded-xl shadow-md p-6 md:p-8">
            {success && (
              <div className="mb-6 bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg">
                ✅ Crop added successfully! Redirecting to dashboard...
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Crop Name & Category */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="cropName" className="block text-sm font-medium text-gray-700 mb-2">
                    Crop Name *
                  </label>
                  <input
                    id="cropName"
                    name="cropName"
                    type="text"
                    required
                    value={formData.cropName}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="e.g., Tomatoes, Wheat"
                  />
                </div>

                <div>
                  <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                    Category *
                  </label>
                  <select
                    id="category"
                    name="category"
                    required
                    value={formData.category}
                    onChange={handleChange}
                    className="input-field"
                  >
                    <option value="">Select category</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Quantity & Unit */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-2">
                    Quantity *
                  </label>
                  <input
                    id="quantity"
                    name="quantity"
                    type="number"
                    required
                    min="1"
                    value={formData.quantity}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="e.g., 100"
                  />
                </div>

                <div>
                  <label htmlFor="unit" className="block text-sm font-medium text-gray-700 mb-2">
                    Unit *
                  </label>
                  <select
                    id="unit"
                    name="unit"
                    required
                    value={formData.unit}
                    onChange={handleChange}
                    className="input-field"
                  >
                    <option value="kg">Kilograms (kg)</option>
                    <option value="quintal">Quintal</option>
                    <option value="ton">Ton</option>
                    <option value="pieces">Pieces</option>
                  </select>
                </div>
              </div>

              {/* Price & Harvest Date */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-2">
                    Price per Unit (₹) *
                  </label>
                  <input
                    id="price"
                    name="price"
                    type="number"
                    required
                    min="1"
                    value={formData.price}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="e.g., 40"
                  />
                </div>

                <div>
                  <label htmlFor="harvestDate" className="block text-sm font-medium text-gray-700 mb-2">
                    Harvest Date
                  </label>
                  <input
                    id="harvestDate"
                    name="harvestDate"
                    type="date"
                    value={formData.harvestDate}
                    onChange={handleChange}
                    className="input-field"
                  />
                </div>
              </div>

              {/* Location */}
              <div>
                <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
                  Location *
                </label>
                <input
                  id="location"
                  name="location"
                  type="text"
                  required
                  value={formData.location}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Village, District, State"
                />
              </div>

              {/* Description */}
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows="4"
                  value={formData.description}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="Provide additional details about your crop (quality, organic, etc.)"
                ></textarea>
              </div>

              {/* Submit Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  type="submit"
                  className="flex-1 btn-primary"
                >
                  Add Crop
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/farmer-dashboard')}
                  className="flex-1 btn-outline"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>

          {/* Tips Card */}
          <div className="mt-6 bg-primary-50 border border-primary-200 rounded-xl p-6">
            <h3 className="font-semibold text-primary-900 mb-3">💡 Tips for Better Listings</h3>
            <ul className="space-y-2 text-sm text-primary-800">
              <li>• Provide accurate quantity and pricing information</li>
              <li>• Mention quality grade and freshness</li>
              <li>• Include clear harvest and availability dates</li>
              <li>• Specify your exact location for easier delivery</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddCrop;
