import React from 'react';
import Logout from './Logout';

const Dashboard = () => {
  return (
    <div className="flex justify-center items-center h-screen">
      <h2 className="text-2xl font-bold">Welcome to the Dashboard</h2>
      <Logout />
    </div>
  );
};

export default Dashboard;
