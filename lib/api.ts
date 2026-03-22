import axios from "axios";
import { router } from "expo-router";
import { useAuthStore } from "@/stores/authStore";

// TODO: replace with env variable (e.g. process.env.EXPO_PUBLIC_API_URL) for staging/production
const api = axios.create({
  baseURL: "http://localhost:8080",
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor — attach Bearer token
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor — on 401 clear auth and redirect to login
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      await useAuthStore.getState().clearAuth();
      router.replace("/(auth)/login");
    }
    return Promise.reject(error);
  }
);

export default api;

// API error shapes for reference
export interface ApiError {
  status: number;
  error: string;
  message: string;
  timestamp: string;
}

export interface ApiValidationError {
  status: number;
  error: string;
  fieldErrors: Record<string, string>;
  timestamp: string;
}
