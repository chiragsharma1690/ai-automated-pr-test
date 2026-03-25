import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('authToken'));

  return (
    <AuthContext.Provider value={{ isAuthenticated, setAuthStatus: setIsAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};
