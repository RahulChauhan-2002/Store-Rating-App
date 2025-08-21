import api from './api';

export const storeService = {
  getAllStores: async (filters = {}) => {
    const params = new URLSearchParams();
    Object.keys(filters).forEach(key => {
      if (filters[key]) {
        params.append(key, filters[key]);
      }
    });

    const response = await api.get(`/stores?${params}`);
    return response;
  },

  createStore: async (storeData) => {
    const response = await api.post('/stores', storeData);
    return response;
  },

  submitRating: async (storeId, rating) => {
    const response = await api.post('/ratings', { storeId, rating });
    return response;
  },

  getUserRatings: async () => {
    const response = await api.get('/ratings/my-ratings');
    return response;
  }
};
