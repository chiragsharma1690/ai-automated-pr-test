import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import ActivityList from '../components/ActivityList';

const Dashboard = () => {
  const { isAuthenticated } = useAuth();
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) return;

    // Simulate API call with setTimeout
    setTimeout(() => {
      const mockData = [
        { id: 1, action: "Logged in", date: "2026-03-26" },
        { id: 2, action: "Updated profile", date: "2026-03-25" },
        { id: 3, action: "Created new post", date: "2026-03-24" },
        { id: 4, action: "Deleted comment", date: "2026-03-23" },
        { id: 5, action: "Logged out", date: "2026-03-22" }
      ];
      setActivities(mockData);
      setLoading(false);
    }, 1000); // Simulate network delay
  }, [isAuthenticated]);

  if (!isAuthenticated) return <div>Redirecting to login...</div>;

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <ActivityList activities={activities} />
      )}
    </div>
  );
};

export default Dashboard;
