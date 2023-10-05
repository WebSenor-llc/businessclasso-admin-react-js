import React from 'react';
import ExpensesList from './list/ExpensesList';
import ExpensesDashboard from './expenses-dashboard/ExpensesDashboard';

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
