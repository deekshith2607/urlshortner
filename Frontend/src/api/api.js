import axios from "axios"
import { useAuth } from "../features/auth/context/AuthProvider";

let accessToken = null
let setTokenCallback = null
let logoutCallback = null

export const configApiJs = ({
  getToken,
  setToken,
  logout,
}) =>{

  accessToken = getToken()
 setTokenCallback = (token) => {
        accessToken = token;
        setToken(token);
    };
  logoutCallback = logout
}

const api = axios.create({
    baseURL:"http://localhost:3000/api",
    withCredentials:true,
    headers:{
        "Content-Type":"application/json"
    }
    
})

api.interceptors.request.use((config) => {
    if (accessToken) {

        config.headers.Authorization =
            `Bearer ${accessToken}`;

    }

    return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const isRefreshRequest = originalRequest?.url?.endsWith("/auth/refresh");
    if (
      error.response?.status === 401 &&
      originalRequest &&
      !isRefreshRequest &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;
        try {
            const refreshResponse = await api.post('/auth/refresh');
            const newAccessToken = refreshResponse.data.accessToken;

          setTokenCallback(newAccessToken);

            originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

            return api(originalRequest);

            
        } catch (refreshError) {
            console.error('Refresh token failed:', refreshError);
            // logoutCallback();
            return Promise.reject(refreshError);
        }
    }
    return Promise.reject(error);
  }
);
export default api
