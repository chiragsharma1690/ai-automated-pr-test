import React from 'react';
import { useAuth } from '../store/authContext';

const Dashboard = () => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) return <div>Redirecting...</div>;

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="bg-white p-8 rounded shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6">Dashboard</h2>
        <p>Welcome, {user.email}!</p>
        <LogoutButton />
      </div>
    </div>
  );
};

export default Dashboard;
