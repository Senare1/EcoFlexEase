import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import api, { setAuthToken } from '../../services/api';
import { hashClientSide } from '../../services/securityUtils';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [authState, setAuthState] = useState({
    user: null,
    loading: true,
    error: null
  });

  const logout = useCallback(() => {
    setAuthState({ user: null, loading: false, error: null });
    setAuthToken(null);
    localStorage.removeItem('sessionTimestamp');
    api.post('auth/logout');
  }, []);

  const refreshSession = useCallback(async () => {
    try {
      const { data } = await api.post('auth/refresh');
      setAuthToken(data.accessToken);
      return data.accessToken;
    } catch (error) {
      logout();
      console.error('Échec de rafraîchissement de session', error);
      return null;
    }
  }, [logout]);

  const fetchUser = useCallback(async () => {
    try {
      const { data } = await api.get('auth/profile-data');
      setAuthState(prev => ({
        ...prev,
        user: data.user,
        error: null
      }));
      localStorage.setItem('sessionTimestamp', Date.now());
    } catch (error) {
      throw new Error('Échec de récupération du profil',error);
    }
  }, []);

  const login = useCallback(async (credentials) => {
    try {
      setAuthState(prev => ({ ...prev, loading: true }));
      const { data } = await api.post('auth/signin', {
        email: credentials.email,
        password: hashClientSide(credentials.password)
      });

      setAuthToken(data.accessToken);
      await fetchUser();
      
    } catch (error) {
      setAuthState(prev => ({
        ...prev,
        error: 'Identifiants incorrects',
        loading: false
      }));
      throw error;
    }
  }, [fetchUser]);

  // Initialisation et vérification de session
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const lastActive = localStorage.getItem('sessionTimestamp');
        if (lastActive && Date.now() - lastActive > 30 * 60 * 1000) {
          throw new Error('Session expirée');
        }

        const token = await refreshSession();
        if (token) await fetchUser();
      } catch {
        logout();
      } finally {
        setAuthState(prev => ({ ...prev, loading: false }));
      }
    };

    initializeAuth();

    const handleSessionExpired = () => logout();
    window.addEventListener('sessionExpired', handleSessionExpired);

    return () => {
      window.removeEventListener('sessionExpired', handleSessionExpired);
    };
  }, [fetchUser, logout, refreshSession]);

  return (
    <AuthContext.Provider value={{
      ...authState,
      login,
      logout,
      refreshSession
    }}>
      {!authState.loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé dans AuthProvider');
  }
  return context;
};