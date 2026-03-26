import React from 'react';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) return <div>Loading...</div>;

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="bg-white p-8 rounded shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6">Welcome, {user.email}!</h2>
        <LogoutButton />
      </div>
    </div>
  );
};

export default Dashboard;
