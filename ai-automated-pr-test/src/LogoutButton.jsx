import React from 'react';
import authContext from './authContext';

const LogoutButton = () => {
  const { setAuthStatus } = React.useContext(authContext);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    setAuthStatus(false);
  };

  return (
    <button onClick={handleLogout}>Logout</button>
  );
};

export default LogoutButton;
