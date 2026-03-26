import React from 'react';
import ActivityItem from './ActivityItem';

const ActivityList = ({ activities }) => {
  return (
    <ul>
      {activities.map(activity => (
        <li key={activity.id}>
          <ActivityItem activity={activity} />
        </li>
      ))}
    </ul>
  );
};

export default ActivityList;
