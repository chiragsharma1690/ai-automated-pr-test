import React from 'react';
import { useNavigate } from 'react-router-dom';

const Logout = ({ setIsAuthenticated }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    setIsAuthenticated(false);
    navigate('/login');
  };

  return (
    <button
      onClick={handleLogout}
      className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
    >
      Logout
    </button>
  );
};

export default Logout;
