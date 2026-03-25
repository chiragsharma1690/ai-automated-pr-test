import React from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div id="dashboard" className="flex justify-center items-center h-screen bg-gray-100">
      <h2 className="text-3xl font-bold">Welcome to the Dashboard</h2>
      <LogoutButton />
    </div>
  );
}

export default Dashboard;
