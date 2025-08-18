import axios from "axios";

// csrfUtils.js
export const getCsrfToken = () => {
  return document.cookie
    .split('; ')
    .find(row => row.startsWith('XSRF-TOKEN='))
    ?.split('=')[1] || '';
};

export const setupCsrfProtection = async () => {
  // Récupère le premier token CSRF
  await axios.get(`${import.meta.env.VITE_API_URL}/csrf-token`, {
    withCredentials: true
  });
};