import React from 'react';
import CommissionList from './list/CommissionList';
import CommissionDashboard from './commission-dashboard/CommissionDashboard';
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
i18next.addResourceBundle('en', 'commission', en);
i18next.addResourceBundle('tr', 'commission', tr);
const CommissionConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  routes: [
    {
      path: '/apps/commission/list',
      element: <CommissionList />,
    },
    {
        path: '/apps/commission/dashboard',
        element: <CommissionDashboard />,
      },
    
  ],
};

export default CommissionConfig;
