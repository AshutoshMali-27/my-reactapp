import axios from "axios";
import { getToken } from "../modules/auth/authapi";

const axiosInstance = axios.create({
  baseURL: "https://localhost:7005/api/",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 90000,
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn("Unauthorized ! logging out ...");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  },
);

export default axiosInstance;
