import axios from 'axios';

const API_BASE_URL = 'http://localhost:4000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('userInfo');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;

// Auth API
export const authAPI = {
  signin: (email: string, password: string) => 
    api.post('/users/signin', { email, password }),
  signup: (name: string, email: string, password: string) => 
    api.post('/users/signup', { name, email, password }),
  forgotPassword: (email: string) => 
    api.post('/users/forget-password', { email }),
  resetPassword: (token: string, password: string) => 
    api.post('/users/reset-password', { token, password }),
  getProfile: () => 
    api.get('/users/profile'),
  updateProfile: (data: { name?: string; email?: string; password?: string }) => 
    api.put('/users/profile', data),
};

// Product API
export const productAPI = {
  getAll: (params?: { page?: number; limit?: number; category?: string; search?: string }) =>
    api.get('/products', { params }),
  getCategories: () =>
    api.get('/products/categories'),
  getBySlug: (slug: string) =>
    api.get(`/products/slug/${slug}`),
  getById: (id: string) =>
    api.get(`/products/${id}`),
  search: (query: string, filters?: { category?: string; minPrice?: number; maxPrice?: number }) =>
    api.get('/products/search', { params: { q: query, ...filters } }),
  createReview: (productId: string, review: { rating: number; comment: string }) =>
    api.post(`/products/${productId}/reviews`, review),
};

// Category API
export const categoryAPI = {
  getAll: () =>
    api.get('/products/categories'),
  create: (name: string) =>
    api.post('/products/categories', { name }),
  update: (id: string, name: string) =>
    api.put(`/products/categories/${id}`, { name }),
  delete: (id: string) =>
    api.delete(`/products/categories/${id}`),
};


// Order API
export const orderAPI = {
  create: (orderData: {
    orderItems: Array<{ product: string; quantity: number; price: number }>;
    shippingAddress: { address: string; city: string; postalCode: string; country: string };
    paymentMethod: string;
    itemsPrice: number;
    taxPrice: number;
    shippingPrice: number;
    totalPrice: number;
  }) => api.post('/orders', orderData),
  getMyOrders: () => 
    api.get('/orders/mine'),
  getById: (id: string) => 
    api.get(`/orders/${id}`),
  pay: (id: string, paymentResult: { id: string; status: string; update_time: string; email_address: string }) => 
    api.put(`/orders/${id}/pay`, paymentResult),
};

// Admin API
export const adminAPI = {
  // User-related endpoints
  getUsers: () =>
    api.get('/users'),
  getUserById: (id: string) =>
    api.get(`/users/${id}`),
  updateUser: (id: string, data: { name?: string; email?: string; role?: string; isActive?: boolean }) =>
    api.put(`/users/${id}`, data),
  deleteUser: (id: string) =>
    api.delete(`/users/${id}`),
  getUserStats: () =>
    api.get('/users/stats'),

  // Product-related endpoints
  getProducts: (params?: { page?: number; limit?: number; category?: string; status?: string }) =>
    api.get('/products/admin', { params }),
  createProduct: (product: FormData | object) =>
    api.post('/products', product),
  updateProduct: (id: string, product: FormData | object) =>
    api.put(`/products/${id}`, product),
  deleteProduct: (id: string) =>
    api.delete(`/products/${id}`),

  // Order-related endpoints
  getOrders: () =>
    api.get('/orders'),
  getOrderSummary: () =>
    api.get('/orders/summary'),
  deliverOrder: (id: string) =>
    api.put(`/orders/${id}/deliver`),
  deleteOrder: (id: string) =>
    api.delete(`/orders/${id}`),
};

// Analytics API (New)
export const analyticsAPI = {
  getRevenueData: (params?: { period?: string; category?: string }) =>
    api.get('/analytics/revenue', { params }),
  getCategoryData: (params?: { startDate?: string; endDate?: string; limit?: number }) =>
    api.get('/analytics/categories', { params }),
  getTopProducts: (params?: { category?: string; startDate?: string; endDate?: string; limit?: number }) =>
    api.get('/analytics/top-products', { params }),
};

// Upload API (New)
export const uploadAPI = {
  uploadFile: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
};



