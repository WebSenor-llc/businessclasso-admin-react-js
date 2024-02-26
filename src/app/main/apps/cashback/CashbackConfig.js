import React from 'react';
import CashbackList from './list/CashbackList';
import en from './i18n/en';
import hi from './i18n/hi';
import i18next from 'i18next';
import { authRoles } from 'src/app/auth';

i18next.addResourceBundle('en', 'cashback-report', en);
i18next.addResourceBundle('hi', 'cashback-report', hi);

const CashbackConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.admin,
  routes: [
    {
      permission: '',
      path: '/apps/cashback/list',
      element: <CashbackList />,
    },
    
  ],
};

export default CashbackConfig;
