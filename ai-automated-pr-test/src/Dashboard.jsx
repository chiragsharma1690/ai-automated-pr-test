import React from 'react';
import authContext from './authContext.js';

function Dashboard() {
  const { logout } = React.useContext(authContext);

  return (
    <div id="dashboard">
      <h2>Welcome to the Dashboard</h2>
      <LogoutButton />
    </div>
  );
}

export default Dashboard;
