import React from 'react';
import CustomerList from './list/CustomerList';
import CustomerForm from './form/CustomerForm';
import CustomerView from './customer-view/CustomerView';
import CustomerDashboard from '../dashboards/dashboard/Customer/CustomerDashboard';
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
i18next.addResourceBundle('en', 'customer', en);
i18next.addResourceBundle('tr', 'customer', tr);
const CustomerConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  routes: [
    {
      path: '/apps/customer/list',
      element: <CustomerList />,
    },
    {
      path: '/apps/customer/form',
      element: <CustomerForm />,
    },
    {
      path: '/apps/update-customer/:customer_id',
      element: <CustomerForm />,
    },
    {
      path: '/apps/customer-view/:customer_id',
      element: <CustomerView />,
    },
    {
      path: '/apps/customer/dashboard',
      element: <CustomerDashboard />,
    },
  ],
};

export default CustomerConfig;
