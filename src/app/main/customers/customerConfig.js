import React from 'react';
import CustomerList from './list/CustomerList';
import CustomerForm from './form/CustomerForm';
import CustomerView from './customer-view/CustomerView';
import CustomerDashboard from '../dashboards/dashboard/Customer/CustomerDashboard';
import en from './i18n/en';
import hi from './i18n/hi';
import i18next from 'i18next';
import { authRoles } from 'src/app/auth';
import CustomerCommission from './customer-view/customer-cashback/CustomerCommission';
import CustomerCashback from './customer-view/customer-cashback/CustomerCashback';

i18next.addResourceBundle('en', 'customer', en);
i18next.addResourceBundle('tr', 'customer', hi);

const CustomerConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.admin,
  routes: [
    {
      permission: '',
      path: '/apps/customer/list',
      element: <CustomerList />,
    },
    {
      permission: '',
      path: '/apps/customer/form',
      element: <CustomerForm />,
    },
    {
      permission: '',
      path: '/apps/update-customer/:customer_id',
      element: <CustomerForm />,
    },
    {
      permission: '',
      path: '/apps/customer-view/:customer_id',
      element: <CustomerView />,
    },
    {
      permission: '',
      path: '/apps/customer/dashboard',
      element: <CustomerDashboard />,
    },
    {
      permission: '',
      path: '/apps/customer-cashback-list/:customer_id',
      element: <CustomerCashback />,
    },
    {
      permission: '',
      path: '/apps/customer-commission-list/:customer_id',
      element: <CustomerCommission />,
    },
  ],
};

export default CustomerConfig;
