import React from 'react';
import PaymentList from './list/PaymentList';
import PaymentDashboard from './payment-dashboard/PaymentDashboard';
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
import { authRoles } from 'src/app/auth';
i18next.addResourceBundle('en', 'payment', en);
i18next.addResourceBundle('tr', 'payment', tr);
const PaymentConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.admin,
  routes: [
    {
      permission: '',
      path: '/apps/payment/list',
      element: <PaymentList />,
    },
    {
      permission: '',
      path: '/apps/payment/dashboard',
      element: <PaymentDashboard />,
    },

  ],
};

export default PaymentConfig;
