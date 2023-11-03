import React from 'react';
import CashbackList from './list/CashbackList';
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
i18next.addResourceBundle('en', 'cashback', en);
i18next.addResourceBundle('tr', 'cashback', tr);
const CashbackConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  routes: [
    {
      path: '/apps/cashback/list',
      element: <CashbackList />,
    },
    
  ],
};

export default CashbackConfig;
