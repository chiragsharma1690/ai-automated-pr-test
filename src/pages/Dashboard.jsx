import React from 'react';
import { useAuth } from '../hooks/useAuth';

const Dashboard = () => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) return <div>Redirecting...</div>;

  return (
    <div id="dashboard">
      <h2>Welcome, {user.email}!</h2>
      <LogoutButton />
    </div>
  );
};

export default Dashboard;
