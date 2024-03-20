import ManageExpenses from "./ManageExpenses";
import i18n from "src/i18n";
import en from "./i18n/en"
import hi from "./i18n/hi"

i18n.addResourceBundle("en", "manage-expense", en)
i18n.addResourceBundle("tr", "manage-expense", hi)

const ManageExpensesConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  routes: [
    {
      permission: 'accounting_manage_expenses',
      path: "/apps/manage-expenses",
      element: <ManageExpenses />,
    },
  ],
};

export default ManageExpensesConfig;
