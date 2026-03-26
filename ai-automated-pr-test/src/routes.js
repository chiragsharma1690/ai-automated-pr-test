import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './LoginPage.jsx';
import Dashboard from './Dashboard.jsx';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={
          <AuthContext.Consumer>
            {({ isAuthenticated }) => 
              isAuthenticated ? <Dashboard /> : <Navigate to="/login" />
            }
          </AuthContext.Consumer>
        } />
      </Routes>
    </Router>
  );
}

export default App;
