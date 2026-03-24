```jsx
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import LoginPage from './LoginPage';
import DashboardPage from './DashboardPage';
import AuthProvider from './AuthProvider';
import LogoutButton from './LogoutButton';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<ProtectedRoute component={DashboardPage} />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
```