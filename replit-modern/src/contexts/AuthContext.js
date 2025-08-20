import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockApi } from '../services/mockApi';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth muss innerhalb eines AuthProvider verwendet werden');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simuliere Laden der gespeicherten Session
    const timer = setTimeout(() => {
      const savedUser = localStorage.getItem('tierheim_user');
      if (savedUser) {
        try {
          setUser(JSON.parse(savedUser));
        } catch (error) {
          localStorage.removeItem('tierheim_user');
        }
      }
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const login = async (username, password) => {
    setLoading(true);
    try {
      // Simuliere API-Aufruf
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const userData = mockApi.login(username, password);
      if (userData) {
        setUser(userData);
        localStorage.setItem('tierheim_user', JSON.stringify(userData));
        toast.success(`Willkommen zurück, ${userData.username}! 🐾`);
        return userData;
      } else {
        throw new Error('Ungültige Anmeldedaten');
      }
    } catch (error) {
      toast.error('Anmeldung fehlgeschlagen. Bitte prüfen Sie Ihre Daten.');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('tierheim_user');
    toast.success('Erfolgreich abgemeldet');
  };

  const updateProfile = (profileData) => {
    const updatedUser = { ...user, ...profileData };
    setUser(updatedUser);
    localStorage.setItem('tierheim_user', JSON.stringify(updatedUser));
    toast.success('Profil erfolgreich aktualisiert');
  };

  const value = {
    user,
    loading,
    login,
    logout,
    updateProfile,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};