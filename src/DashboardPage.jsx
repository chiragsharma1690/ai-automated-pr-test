```jsx
import React from 'react';
import LogoutButton from './LogoutButton';

const DashboardPage = () => {
  return (
    <div className="dashboard-container">
      <h2>Dashboard</h2>
      <p>Welcome to your dashboard!</p>
      <LogoutButton />
    </div>
  );
};

export default DashboardPage;
```