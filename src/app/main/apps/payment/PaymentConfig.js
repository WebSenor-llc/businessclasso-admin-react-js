import React from 'react';
import PaymentList from './list/PaymentList';
import PaymentDashboard from './payment-dashboard/PaymentDashboard';

const PaymentConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  routes: [
    {
      path: '/apps/payment/list',
      element: <PaymentList />,
    },
    {
        path: '/apps/payment/dashboard',
        element: <PaymentDashboard />,
      },
    
  ],
};

export default PaymentConfig;
