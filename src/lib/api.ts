import axios from 'axios';
import { auth } from './firebase';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001/api',
});

api.interceptors.request.use(async (config) => {
  let token = null;

  // 1. Try Admin JWT from localStorage first (takes precedence for administrative actions)
  if (typeof window !== "undefined") {
    const adminUser = localStorage.getItem("adminUser");
    if (adminUser) {
        try {
            const parsed = JSON.parse(adminUser);
            token = parsed.token;
        } catch (e) {
            console.error("❌ API: Admin session corrupted");
        }
    }
  }

  // 2. If no admin token, fall back to Firebase token (for student/teacher sessions)
  if (!token && auth.currentUser) {
    try {
      token = await auth.currentUser.getIdToken();
    } catch (e) {
      // Silent - no logging
    }
  }

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Handle 401 errors by refreshing token and retrying
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    // If 401 and we haven't retried yet
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      // Try to refresh Firebase token and retry
      if (auth.currentUser) {
        try {
          const newToken = await auth.currentUser.getIdToken(true); // Force refresh
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return api(originalRequest);
        } catch (e) {
          // Token refresh failed, mark as auth error
          return Promise.reject({ ...error, isAuthError: true });
        }
      }
      
      // No Firebase user, mark as auth error
      return Promise.reject({ ...error, isAuthError: true });
    }
    
    return Promise.reject(error);
  }
);

export default api;
