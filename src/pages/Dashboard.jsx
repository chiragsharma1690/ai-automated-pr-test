import React from 'react';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) return <div>Loading...</div>;

  return (
    <div id="dashboard" className="flex justify-center items-center h-screen">
      <h2 className="text-2xl font-bold mb-6">Welcome, {user.email}!</h2>
      <LogoutButton />
    </div>
  );
};

export default Dashboard;
