import React from 'react';
import CommissionList from './list/CommissionList';
import CommissionDashboard from './commission-dashboard/CommissionDashboard';
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
import { authRoles } from 'src/app/auth';

i18next.addResourceBundle('en', 'commission', en);
i18next.addResourceBundle('tr', 'commission', tr);

const CommissionConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.admin,
  routes: [
    {
      permission: 'sidebar_commission_report',
      path: '/apps/commission/list',
      element: <CommissionList />,
    },
    {
      permission: 'sidebar_commission_dashboard',
        path: '/apps/commission/dashboard',
        element: <CommissionDashboard />,
      },
    
  ],
};

export default CommissionConfig;
