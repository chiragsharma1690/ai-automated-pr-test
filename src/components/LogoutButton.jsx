import React from 'react';
import { useAuth } from '../context/AuthContext';

const LogoutButton = () => {
  const { logout } = useAuth();

  return (
    <button onClick={logout} className="bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700 focus:outline-none">
      Logout
    </button>
  );
};

export default LogoutButton;
