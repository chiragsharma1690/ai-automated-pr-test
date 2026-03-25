```javascript
import React from 'react';
import { useAuth } from './authContext';

const LogoutButton = () => {
  const { logout, isAuthenticated } = useAuth();

  return (
    <button onClick={logout} disabled={!isAuthenticated}>
      Logout
    </button>
  );
};

export default LogoutButton;
```