import React from 'react';
import authContext from './authContext.js';

function LogoutButton() {
  const { logout } = React.useContext(authContext);

  return (
    <button onClick={logout}>Logout</button>
  );
}

export default LogoutButton;
