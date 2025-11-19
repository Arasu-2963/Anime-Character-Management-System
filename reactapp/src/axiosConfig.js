// axiosConfig.js
import axios from 'axios';

const instance = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

// Add request interceptor to include token
instance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Add response interceptor to handle errors
instance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const errorData = error.response.data;
      error.response.data = {
        ...errorData,
        message: 
          (typeof errorData?.message === 'string' ? errorData.message : null) ||
          (typeof errorData?.error === 'string' ? errorData.error : null) ||
          'An error occurred'
      };
    } else if (error.code === 'ECONNABORTED') {
      console.error('Request timeout - backend may not be running');
    } else if (error.code === 'ERR_NETWORK') {
      console.error('Network error - backend is not reachable at http://localhost:8080');
    }
    return Promise.reject(error);
  }
);

export default instance;
