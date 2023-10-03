import React from 'react';
import CustomerList from './list/CustomerList';
import CustomerForm from './form/CustomerForm';
import CustomerView from './customer-view/CustomerView';
import CustomerDashboard from '../dashboards/dashboard/Customer/CustomerDashboard';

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
