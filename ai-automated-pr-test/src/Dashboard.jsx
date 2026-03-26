import React from 'react';
import authContext from './authContext';

const Dashboard = () => {
  const { isAuthenticated } = React.useContext(authContext);

  if (!isAuthenticated) return <div>Redirecting...</div>;

  return (
    <div id="dashboard">
      <h2>Welcome to the Dashboard</h2>
      <LogoutButton />
    </div>
  );
};

export default Dashboard;
