import axios from "axios";
// import { getAccessToken} from "../trash/authHelpers";

const API_URL = "http://127.0.0.1:8000/api";

//Create axios instance for any request
const api = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
});

//Join the bearer token for any needed request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// //Retrieve the response code
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      return window.location === "/"
    }
    return Promise.reject(error);
  }
);

export default api;
