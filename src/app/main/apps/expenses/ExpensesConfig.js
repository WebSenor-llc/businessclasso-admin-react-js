import React from 'react';
import ExpensesList from './list/ExpensesList';
import ExpensesDashboard from './expenses-dashboard/ExpensesDashboard';
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
import { authRoles } from 'src/app/auth';
i18next.addResourceBundle('en', 'expenses', en);
i18next.addResourceBundle('tr', 'expenses', tr);
const ExpensesConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.admin,
  routes: [
    {
      permission: '',
      path: '/apps/expenses/list',
      element: <ExpensesList />,
    },
    {
      permission: '',
        path: '/apps/expenses/dashboard',
        element: <ExpensesDashboard />,
      },
    
  ],
};

export default ExpensesConfig;
