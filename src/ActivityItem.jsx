import React from 'react';

const ActivityItem = ({ activity }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md mb-2">
      <p>{activity.action}</p>
      <p className="text-gray-500">{activity.date}</p>
    </div>
  );
};

export default ActivityItem;
