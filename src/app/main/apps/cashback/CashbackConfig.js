import React from 'react';
import CashbackList from './list/CashbackList';
import i18n from 'src/i18n';
import en from './i18n/en';
import hi from './i18n/hi';
import { authRoles } from 'src/app/auth';

i18n.addResourceBundle('en', 'cashback-report', en);
i18n.addResourceBundle('tr', 'cashback-report', hi);

const CashbackConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.admin,
  routes: [
    {
      permission: 'sidebar_cashback_report',
      path: '/apps/cashback/list',
      element: <CashbackList />,
    },
    
  ],
};

export default CashbackConfig;
