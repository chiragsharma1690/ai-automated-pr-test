import React from 'react';
import ActivityItem from '../ActivityItem.jsx';

const ActivityList = ({ activities }) => {
  return (
    <ul className="activity-list">
      {activities.map(activity => (
        <li key={activity.id}>
          <ActivityItem activity={activity} />
        </li>
      ))}
    </ul>
  );
};

export default ActivityList;
