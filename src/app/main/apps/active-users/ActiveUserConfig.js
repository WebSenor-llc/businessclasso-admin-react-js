import React from 'react';
import ActiveUsersList from './list/ActiveUsersList';
import ActiveUserDashboard from './active-user-dashboard/ActiveUserDashboard';

const ActiveUserConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  routes: [
    {
      path: '/apps/active-users/list',
      element: <ActiveUsersList />,
    },
    {
        path: '/apps/active-users/dashboard',
        element: <ActiveUserDashboard />,
      },
    
  ],
};

export default ActiveUserConfig;
