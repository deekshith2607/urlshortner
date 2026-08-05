import axios from "axios"
import { useAuth } from "../features/auth/context/AuthProvider";

const api = axios.create({
    baseURL:"http://localhost:3000/api",
    withCredentials:true,
    headers:{
        "Content-Type":"application/json"
    }
    
})

api.interceptors.request.use((config) => {
  const token = useAuth()?.token; // Access the token from the auth context
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response && error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
        try {
            const refreshResponse = await api.post('/auth/refresh');
            const newAccessToken = refreshResponse.data.accessToken;

            useAuth().setToken(newAccessToken);

            originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

            return api(originalRequest);

            
        } catch (refreshError) {
            console.error('Refresh token failed:', refreshError);
            useAuth().logout();
            return Promise.reject(refreshError);
        }
    }
    return Promise.reject(error);
  }
);
export default api
