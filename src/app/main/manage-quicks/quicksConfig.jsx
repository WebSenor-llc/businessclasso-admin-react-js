import QuicksList from "./list/QuicksList";
import { authRoles } from "src/app/auth";
import i18n from "src/i18n";
import en from "./i18n/en";
import hi from "./i18n/hi";

i18n.addResourceBundle("en", "quicks", en);
i18n.addResourceBundle("tr", "quicks", hi);

const QuicksConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.admin,
  routes: [
    {
      path: "/apps/manage-quicks/list",
      element: <QuicksList />,
      permission: "",
    },
  ],
};

export default QuicksConfig;
