import React from 'react';

const ActivityItem = ({ activity }) => {
  return (
    <div className="activity-item">
      <p>{activity.action}</p>
      <p>{activity.date}</p>
    </div>
  );
};

export default ActivityItem;
