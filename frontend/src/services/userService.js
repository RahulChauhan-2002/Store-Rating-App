import api from './api';

export const userService = {
  getDashboardStats: async () => {
    const response = await api.get('/users/dashboard/stats');
    return response;
  },

  getAllUsers: async (filters = {}) => {
    const params = new URLSearchParams();
    Object.keys(filters).forEach(key => {
      if (filters[key]) {
        params.append(key, filters[key]);
      }
    });

    const response = await api.get(`/users?${params}`);
    return response;
  },

  createUser: async (userData) => {
    const response = await api.post('/users', userData);
    return response;
  },

  getStoreOwnerDashboard: async () => {
    const response = await api.get('/users/dashboard/store');
    return response;
  }
};
