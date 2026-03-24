```javascript
import React from 'react';
import { useAuth } from './authContext';

const LogoutButton = () => {
  const { logout, navigate } = useAuth();

  return (
    <button onClick={() => {
      logout();
      navigate('/login');
    }}>
      Logout
    </button>
  );
};

export default LogoutButton;
```