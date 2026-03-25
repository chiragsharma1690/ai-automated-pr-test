import React from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  const { logout } = React.useContext(AuthContext);

  return (
    <div>
      <h2>Dashboard</h2>
      <button onClick={() => logout()}>Logout</button>
    </div>
  );
};

export default Dashboard;
