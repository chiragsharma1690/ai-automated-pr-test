```jsx
import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import LoginPage from './LoginPage';
import LogoutButton from './LogoutButton';
import Dashboard from './Dashboard';
import AuthContext from './context/AuthContext';

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userToken, setUserToken] = useState(null);

  const login = (userData) => {
    // Mock token
    const mockToken = 'mocked_token';
    setUserToken(mockToken);
    localStorage.setItem('authToken', mockToken);
    setIsAuthenticated(true);
  };

  const logout = () => {
    setUserToken(null);
    localStorage.removeItem('authToken');
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, userToken, login, logout }}>
      <Router>
        <Routes>
          <Route path="/login" element={<LoginPage onLogin={login} />} />
          <Route
            path="/dashboard"
            element={
              isAuthenticated ? (
                <>
                  <LogoutButton onLogout={logout} />
                  <Dashboard />
                </>
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthContext.Provider>
  );
};

export default App;
```