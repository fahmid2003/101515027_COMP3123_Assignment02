// src/api/axiosConfig.js
import axios from 'axios';

// The base URL for your backend server
// Ensure this matches the port your backend is running on (e.g., 3001)
const API_BASE_URL = 'http://localhost:3001/api/v1';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request Interceptor: Add JWT token to headers if available
api.interceptors.request.use(
    config => {
        const token = localStorage.getItem('token');
        if (token) {
            // Protect against accidentally sending Content-Type for file uploads
            if (config.data instanceof FormData) {
                 delete config.headers['Content-Type'];
            } else {
                 config.headers['Content-Type'] = 'application/json';
            }
            
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    error => {
        return Promise.reject(error);
    }
);

export default api;