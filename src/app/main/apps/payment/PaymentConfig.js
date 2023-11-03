import React from 'react';
import PaymentList from './list/PaymentList';
import PaymentDashboard from './payment-dashboard/PaymentDashboard';
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
i18next.addResourceBundle('en', 'payment', en);
i18next.addResourceBundle('tr', 'payment', tr);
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
