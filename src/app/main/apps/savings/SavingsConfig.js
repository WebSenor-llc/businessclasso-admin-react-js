import React from 'react';
import SavingsList from './list/SavingsList';
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
import { authRoles } from 'src/app/auth';
i18next.addResourceBundle('en', 'savings', en);
i18next.addResourceBundle('tr', 'savings', tr);
const SavingsConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.admin,
  routes: [
    {
      permission: '',
      path: '/apps/savings/list',
      element: <SavingsList />,
    },
    
  ],
};

export default SavingsConfig;
