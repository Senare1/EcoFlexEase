import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import api, { setRefreshTokenFn } from '../../services/api';
import {redirectUser} from '../../services/redirectUser';

const LOGIN_URL = 'auth/signin';
const REFRESH_URL = 'auth/refresh-token';
const PROFIL_DATA_URL = 'auth/profile-data';

const AuthContext = createContext();

const decodeJwt = (token) => {
  if (!token) return null;
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(base64));
  } catch (error) {
    console.error('Failed to decode JWT', error);
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userInfo, setUserInfo] = useState();
  const [loading, setLoading] = useState(true);

  // Déclarez d'abord toutes les fonctions
  const logout = useCallback(() => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    delete axios.defaults.headers.common['Authorization'];
    setUser(null);
  }, []);

  const refreshAccessToken = useCallback(async () => {
    const refreshToken = localStorage.getItem('refreshToken');
    if (!refreshToken) {
      logout();
      return null;
    }

    try {
      const { data } = await axios.post(`${import.meta.env.VITE_APP_API_URL}${REFRESH_URL}`, { refreshToken });
      const { accessToken } = data;
      localStorage.setItem('accessToken', accessToken);
      return accessToken;
    } catch (error) {
      console.error('Refresh token failed', error);
      logout();
      return null;
    }
  }, [logout]);

  // Enregistrez la fonction de rafraîchissement
  useEffect(() => {
    setRefreshTokenFn(refreshAccessToken);
    return () => setRefreshTokenFn(null);
  }, [refreshAccessToken]);

  const fetchUserProfile = useCallback(async (token) => {
    try {
      const { data } = await axios.get(`${import.meta.env.VITE_APP_API_URL}${PROFIL_DATA_URL}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUser(data.data.user);
      setUserInfo(data.data)
      console.log('User profile fetched successfully:', data.data);
      return data;
    } catch (error) {
      if (error.response?.status === 401) {
        throw error;
      }
      console.error('Failed to fetch profile', error);
      throw error;
    }
  }, []);

  const initializeAuth = useCallback(async () => {
    const token = localStorage.getItem('accessToken');
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      await fetchUserProfile(token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } catch (error) {
      if (error.response?.status === 401) {
        try {
          const newToken = await refreshAccessToken();
          if (newToken) {
            await fetchUserProfile(newToken);
            axios.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;
          }
        } catch (refreshError) {
          console.error('Refresh token failed', refreshError);
          logout();
        }
      } else {
        logout();
      }
    } finally {
      setLoading(false);
    }
  }, [fetchUserProfile, refreshAccessToken, logout]);

  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  const login = useCallback(async (credentials) => {
    try {
      const { data } = await api.post(LOGIN_URL, credentials);
      const { accessToken, refreshToken } = data.data;

      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('refreshToken', refreshToken);
      
      await fetchUserProfile(accessToken);
      axios.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`;
      
      const role = decodeJwt(accessToken)?.role;
      return role ? redirectUser(role) : '/';
    } catch (error) {
      console.error('Login failed', error);
      throw error;
    }
  }, [fetchUserProfile]);

  return (
    <AuthContext.Provider value={{ 
      user, 
      userInfo,
      loading, 
      login, 
      logout, 
      refreshAccessToken 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);