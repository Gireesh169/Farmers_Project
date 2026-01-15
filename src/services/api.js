// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

// Helper function to get auth headers
const getAuthHeaders = () => {
  const user = localStorage.getItem('user');
  if (user) {
    const { token } = JSON.parse(user);
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token || ''}`,
    };
  }
  return {
    'Content-Type': 'application/json',
  };
};

// Generic API request handler
const apiRequest = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        ...getAuthHeaders(),
        ...options.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Something went wrong');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Authentication APIs
export const authAPI = {
  login: (credentials) => 
    apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),

  register: (userData) =>
    apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    }),

  logout: () =>
    apiRequest('/auth/logout', {
      method: 'POST',
    }),
};

// User APIs
export const userAPI = {
  getProfile: () => apiRequest('/user/profile'),

  updateProfile: (userData) =>
    apiRequest('/user/profile', {
      method: 'PUT',
      body: JSON.stringify(userData),
    }),

  changePassword: (passwordData) =>
    apiRequest('/user/change-password', {
      method: 'POST',
      body: JSON.stringify(passwordData),
    }),
};

// Crop APIs
export const cropAPI = {
  getAllCrops: (filters = {}) => {
    const queryParams = new URLSearchParams(filters).toString();
    return apiRequest(`/crops?${queryParams}`);
  },

  getCropById: (id) => apiRequest(`/crops/${id}`),

  createCrop: (cropData) =>
    apiRequest('/crops', {
      method: 'POST',
      body: JSON.stringify(cropData),
    }),

  updateCrop: (id, cropData) =>
    apiRequest(`/crops/${id}`, {
      method: 'PUT',
      body: JSON.stringify(cropData),
    }),

  deleteCrop: (id) =>
    apiRequest(`/crops/${id}`, {
      method: 'DELETE',
    }),

  getMyCrops: () => apiRequest('/crops/my-crops'),
};

// Order APIs
export const orderAPI = {
  getAllOrders: () => apiRequest('/orders'),

  getOrderById: (id) => apiRequest(`/orders/${id}`),

  createOrder: (orderData) =>
    apiRequest('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    }),

  updateOrderStatus: (id, status) =>
    apiRequest(`/orders/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),

  getMyOrders: () => apiRequest('/orders/my-orders'),
};

// Scheme APIs
export const schemeAPI = {
  getAllSchemes: () => apiRequest('/schemes'),

  getSchemeById: (id) => apiRequest(`/schemes/${id}`),

  applyForScheme: (schemeId, applicationData) =>
    apiRequest(`/schemes/${schemeId}/apply`, {
      method: 'POST',
      body: JSON.stringify(applicationData),
    }),

  getMyApplications: () => apiRequest('/schemes/my-applications'),
};

// Dashboard APIs
export const dashboardAPI = {
  getFarmerStats: () => apiRequest('/dashboard/farmer/stats'),

  getBuyerStats: () => apiRequest('/dashboard/buyer/stats'),

  getRecentActivities: () => apiRequest('/dashboard/activities'),
};

// Export all APIs
const api = {
  auth: authAPI,
  user: userAPI,
  crop: cropAPI,
  order: orderAPI,
  scheme: schemeAPI,
  dashboard: dashboardAPI,
};

export default api;
