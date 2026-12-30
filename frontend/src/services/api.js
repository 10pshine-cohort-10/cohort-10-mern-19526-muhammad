import axios from 'axios';
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  timeout: 10000,
  withCredentials: true,
});
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      (error.code === 'ECONNABORTED'
        ? 'The server took too long to respond.'
        : error.message === 'Network Error'
          ? 'Cannot reach the Leafnote server. Check that the backend is running.'
          : error.message);
    return Promise.reject(new Error(message));
  },
);
export default api;
