import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './LoginPage.jsx';
import Dashboard from './Dashboard.jsx';
import authContext from './authContext';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={
          <authContext.Consumer>
            {({ isAuthenticated }) => 
              isAuthenticated ? <Dashboard /> : <LoginPage />
            }
          </authContext.Consumer>
        } />
      </Routes>
    </Router>
  );
}

export default App;
