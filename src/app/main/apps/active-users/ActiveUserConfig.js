import React from 'react';
import ActiveUsersList from './list/ActiveUsersList';
import ActiveUserDashboard from './active-user-dashboard/ActiveUserDashboard';
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
import { authRoles } from 'src/app/auth';
i18next.addResourceBundle('en', 'active-user', en);
i18next.addResourceBundle('tr', 'active-user', tr);
const ActiveUserConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.admin,
  routes: [
    {
      permission: '',
      path: '/apps/active-users/list',
      element: <ActiveUsersList />,
    },
    {
      permission: '',
        path: '/apps/active-users/dashboard',
        element: <ActiveUserDashboard />,
      },
    
  ],
};

export default ActiveUserConfig;
