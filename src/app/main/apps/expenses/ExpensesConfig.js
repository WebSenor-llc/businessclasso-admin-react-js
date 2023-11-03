import React from 'react';
import ExpensesList from './list/ExpensesList';
import ExpensesDashboard from './expenses-dashboard/ExpensesDashboard';
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
i18next.addResourceBundle('en', 'expenses', en);
i18next.addResourceBundle('tr', 'expenses', tr);
const ExpensesConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  routes: [
    {
      path: '/apps/expenses/list',
      element: <ExpensesList />,
    },
    {
        path: '/apps/expenses/dashboard',
        element: <ExpensesDashboard />,
      },
    
  ],
};

export default ExpensesConfig;
