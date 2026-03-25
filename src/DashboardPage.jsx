```javascript
import React from 'react';
import { useAuth } from './authContext';

const DashboardPage = () => {
  const { isAuthenticated, logout } = useAuth();

  if (!isAuthenticated) {
    return <div>Redirecting to Login...</div>;
  }

  return (
    <div className="dashboard-container">
      <h1>Welcome to the Dashboard</h1>
      <LogoutButton />
    </div>
  );
};

export default DashboardPage;
```