import axios from 'axios';
import { getCsrfToken, validateResponse } from './securityUtils';

const api = axios.create({
  baseURL: "http://10.40.0.78:4000/api/v1/erp/stag/",
  withCredentials: true,
  timeout: 10000
});

console.log('API URL:', api.baseURL);

// Intercepteurs de sécurité
api.interceptors.request.use(config => {
  config.headers = {
    'X-CSRF-Token': getCsrfToken(),
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
    ...config.headers
  };
  return config;
});

api.interceptors.response.use(
  response => validateResponse(response),
  error => {
    if (error.response?.status === 401) {
      window.dispatchEvent(new CustomEvent('sessionExpired'));
    }
    return Promise.reject(error);
  }
);

export const setAuthToken = (token) => {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common['Authorization'];
  }
};

export default api;