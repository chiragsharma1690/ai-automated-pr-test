import React from 'react';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <div>Redirecting to Login...</div>;
  }

  return (
    <div id="dashboardContent">
      <h1>Welcome, {user.email}!</h1>
      <LogoutButton />
    </div>
  );
};

export default Dashboard;
