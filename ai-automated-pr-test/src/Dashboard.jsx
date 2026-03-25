import React from 'react';
import authContext from './authContext';

function Dashboard() {
  const { setAuthStatus } = React.useContext(authContext);

  return (
    <div id="dashboard">
      <h2>Welcome to the Dashboard</h2>
      <LogoutButton />
    </div>
  );
}

export default Dashboard;
