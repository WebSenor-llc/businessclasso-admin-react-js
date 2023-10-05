import React from 'react';
import CommissionList from './list/CommissionList';
import CommissionDashboard from './commission-dashboard/CommissionDashboard';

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
