import React from 'react';

const ActivityItem = ({ activity }) => {
  return (
    <div className="activity-item">
      <p>{activity.action}</p>
      <small>{new Date(activity.date).toLocaleString()}</small>
    </div>
  );
};

export default ActivityItem;
