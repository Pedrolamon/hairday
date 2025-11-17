import axios from "axios";
import { AUTH_TOKEN_CONSTANT } from "../constants/auth-token-constants";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 5000,
})

api.interceptors.request.use((config) => {
const token = localStorage.getItem(AUTH_TOKEN_CONSTANT);
  console.log("🔑 Interceptor - recovered token:", token);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
