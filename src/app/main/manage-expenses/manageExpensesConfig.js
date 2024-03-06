import ManageExpenses from "./ManageExpenses";
import i18n from "src/i18n";
import en from "./i18n/en"
import hi from "./i18n/hi"

i18n.addResourceBundle("en", "manage-expense", en)
i18n.addResourceBundle("hi", "manage-expense", hi)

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
