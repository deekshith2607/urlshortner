import React, { createContext, useEffect, useState } from "react";
import api, { configApiJs } from "../../../api/api";
import { useNavigate } from "react-router-dom";

const authContext = createContext(null);

const AuthProvider = ({ children }) => {
  const [loading, setloading] = useState(false);
  const [error, seterror] = useState(null);
  const [token, settoken] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    configApiJs({
      getToken: () => token,
      setToken: settoken,
      logout: logout,
    });
  }, []);

  const login = async (email, password) => {
    try {
      setloading(true);
      seterror(null)
      const data = await api.post("/auth/login", { email, password });
      settoken(data.data.accessToken);
    } catch (error) {
      seterror(error.data?.message ||
            "Something went wrong");
      
    } finally {
      setloading(false);
    }
  };

  const register = async (nameOrPayload, email, password) => {
    try {
      setloading(true);
      seterror(null)

      const payload =
        typeof nameOrPayload === "object" &&
        nameOrPayload !== null &&
        !Array.isArray(nameOrPayload)
          ? nameOrPayload
          : { name: nameOrPayload, email, password };

      const { name, email: userEmail, password: userPassword } = payload;

      if (!name || !userEmail || !userPassword) {
        throw new Error("Name, email, and password are required");
      }

      const response = await api.post("/auth/register", {
        name,
        email: userEmail,
        password: userPassword,
      });
      console.log(response.data);
      navigate('/login')

      return response.data;
    } catch (error) {
     
      seterror(
        error.response?.data?.message || error.message || "Registration failed",
      );
    } finally {
      setloading(false);
    }
  };

  const logout = async () => {
    try {
      setloading(true);
      seterror(null)
      const data = await api.post("/auth/logout");
      settoken(null);
    } catch (error) {
      seterror(error.response?.data?.message ||
            "Something went wrong");
    } finally {
      setloading(false);
    }
  };

  const refresh = async () => {
    try {
      setloading(true);
      seterror(null)
      const data = await api.post("/auth/refresh-token");
      settoken(data.accessToken);
    } catch (error) {
      seterror(error.response?.data?.message ||
            "Something went wrong");
    } finally {
      setloading(false);
    }
  };

  return (
    <authContext.Provider
      value={{
        login,
        register,
        token,
        loading,
        error,
        logout,
        refresh,
        settoken,
      }}
    >
      {children}
    </authContext.Provider>
  );
};

export default AuthProvider;
export const useAuth = () => React.useContext(authContext);
