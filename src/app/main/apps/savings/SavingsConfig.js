import React from 'react';
import SavingsList from './list/SavingsList';

const SavingsConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  routes: [
    {
      path: '/apps/savings/list',
      element: <SavingsList />,
    },
    
  ],
};

export default SavingsConfig;
