import React, { useEffect, useState } from 'react';
import ActivityList from '../ActivityList.jsx';

const Dashboard = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call with setTimeout
    setTimeout(() => {
      const mockData = [
        { id: 1, action: "Logged in", date: "2026-03-26" },
        { id: 2, action: "Updated profile", date: "2026-03-25" },
        { id: 3, action: "Created new post", date: "2026-03-24" },
        { id: 4, action: "Deleted old post", date: "2026-03-23" },
        { id: 5, action: "Logged out", date: "2026-03-22" }
      ];
      setActivities(mockData);
      setLoading(false);
    }, 1000); // Simulate network delay
  }, []);

  return (
    <div className="dashboard">
      {loading ? (
        <div>Loading...</div>
      ) : (
        <ActivityList activities={activities} />
      )}
    </div>
  );
};

export default Dashboard;
