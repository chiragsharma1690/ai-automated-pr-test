import React from 'react';
import { useContext } from 'react';
import AuthContext from '../store/authContext';

const LogoutButton = () => {
  const authContext = useContext(AuthContext);

  const handleLogout = () => {
    authContext.logout();
  };

  return (
    <button onClick={handleLogout}>Logout</button>
  );
};

export default LogoutButton;