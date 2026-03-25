import React from 'react';
import authContext from './authContext.js';

function LogoutButton() {
  const { setAuthStatus } = React.useContext(authContext);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    setAuthStatus(false);
  };

  return (
    <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded-lg">
      Logout
    </button>
  );
}

export default LogoutButton;
