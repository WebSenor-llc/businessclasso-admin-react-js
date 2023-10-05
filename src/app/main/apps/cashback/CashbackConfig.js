import React from 'react';
import CashbackList from './list/CashbackList';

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
