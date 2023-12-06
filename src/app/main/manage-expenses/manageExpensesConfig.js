import ManageExpenses from "./ManageExpenses";

const ManageExpensesConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  routes: [
    {
      permission: '',
      path: "/apps/manage-expenses",
      element: <ManageExpenses />,
    },
  ],
};

export default ManageExpensesConfig;
