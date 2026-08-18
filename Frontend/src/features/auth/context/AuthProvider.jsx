import React, {
  createContext,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { useNavigate } from "react-router-dom";

import api, { configApiJs } from "../../../api/api";

const authContext = createContext(null);

const AuthProvider = ({ children }) => {
  const navigate = useNavigate();

  // =========================
  // STATE
  // =========================

  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [authLoading, setauthLoading] = useState(true)

  // Keep the latest token available to Axios
  // without recreating interceptors.
  const tokenRef = useRef(null);

  // =========================
  // TOKEN STATE SYNC
  // =========================


  //Intial rrefresh

  useEffect(() => {
  const checkAuth = async () => {
    try {
      const response = await api.post("/auth/refresh");

      const newAccessToken = response.data.accessToken;

      tokenRef.current = newAccessToken;
      setToken(newAccessToken);
    } catch (error) {
      tokenRef.current = null;
      setToken(null);
    } finally {
      setauthLoading(false);
    }
  };

  checkAuth();
}, []);
  useEffect(() => {
    tokenRef.current = token;
  }, [token]);

  // =========================
  // LOGOUT
  // =========================

  const logout = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      await api.post("/auth/logout");

      // Clear access token
      tokenRef.current = null;
      setToken(null);

      navigate("/login");
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Logout failed"
      );
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  // =========================
  // CONFIGURE AXIOS
  // =========================

  useEffect(() => {
    configApiJs({
      getToken: () => tokenRef.current,

      setToken: (newToken) => {
        tokenRef.current = newToken;
        setToken(newToken);
      },

      logout,
    });
  }, [logout]);

  // =========================
  // LOGIN
  // =========================

  const login = async (email, password) => {
    try {
      setLoading(true);
      setError(null);

      const response = await api.post("/auth/login", {
        email,
        password,
      });

      const accessToken = response.data.accessToken;

      if (!accessToken) {
        throw new Error("Access token not received");
      }

      // Update ref immediately
      tokenRef.current = accessToken;

      // Update React state
      setToken(accessToken);

      console.log("Login successful");
      console.log("Access Token:", accessToken);

      navigate("/dashboard");

      return response.data;
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Login failed";

      setError(message);

      throw error;
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // REGISTER
  // =========================

  const register = async (
    nameOrPayload,
    email,
    password
  ) => {
    try {
      setLoading(true);
      setError(null);

      let payload;

      // Supports:
      // register(name, email, password)
      //
      // OR
      //
      // register({
      //   name,
      //   email,
      //   password
      // })

      if (
        typeof nameOrPayload === "object" &&
        nameOrPayload !== null &&
        !Array.isArray(nameOrPayload)
      ) {
        payload = nameOrPayload;
      } else {
        payload = {
          name: nameOrPayload,
          email,
          password,
        };
      }

      const {
        name,
        email: userEmail,
        password: userPassword,
      } = payload;

      // Validation
      if (!name || !userEmail || !userPassword) {
        throw new Error(
          "Name, email, and password are required"
        );
      }

      const response = await api.post(
        "/auth/register",
        {
          name,
          email: userEmail,
          password: userPassword,
        }
      );

      console.log("Registration successful");
      console.log(response.data);

      navigate("/login");

      return response.data;
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Registration failed";

      setError(message);

      throw error;
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // REFRESH ACCESS TOKEN
  // =========================

  const refresh = async () => {
    try {
      setRefreshing(true);
      setError(null);

      const response = await api.post(
        "/auth/refresh"
      );

      const newAccessToken =
        response.data.accessToken;

      if (!newAccessToken) {
        throw new Error(
          "Access token not received"
        );
      }

      // Update immediately
      tokenRef.current = newAccessToken;

      // Update React state
      setToken(newAccessToken);

      console.log("Access token refreshed");

      return newAccessToken;
    } catch (error) {
      console.log("Refresh failed");

      tokenRef.current = null;
      setToken(null);

      throw error;
    } finally {
      setRefreshing(false);
    }
  };

  // =========================
  // CONTEXT
  // =========================

  const value = {
    // Authentication
    token,
    isAuthenticated: !!token,

    // Functions
    login,
    register,
    logout,
    refresh,

    // Loading
    loading,
    refreshing,
    authLoading,

    // Error
    error,
    setError,

    // Token setter
    setToken,
  };

  return (
    <authContext.Provider value={value}>
      {children}
    </authContext.Provider>
  );
};

// =========================
// CUSTOM HOOK
// =========================

export const useAuth = () => {
  const context = React.useContext(authContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
};

export default AuthProvider;