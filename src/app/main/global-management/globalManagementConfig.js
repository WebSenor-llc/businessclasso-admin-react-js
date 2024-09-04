import { authRoles } from "src/app/auth";
import GlobalProductService from "./list/GlobalProductService";
import en from "./i18n/en";
import hi from "./i18n/hi";
import i18next from "i18next";
import GlobalProductCategory from "./list/GlobalProductCategory";
import GlobalUnits from "./list/GlobalUnits";
import GlobalHsn from "./list/GlobalHns";

i18next.addResourceBundle("en", "global-management", en);
i18next.addResourceBundle("tr", "global-management", hi);

const GlobalManagementConfig = {
  settings: {
    config: {
      layout: {},
    },
  },
  auth: authRoles.admin,
  routes: [
    {
      permission: "",
      path: "/apps/global-management/productsservice/list",
      element: <GlobalProductService />,
    },
    {
      permission: "",
      path: "/apps/global-management/productservicecategory/list",
      element: <GlobalProductCategory />,
    },
    {
      permission: "",
      path: "/apps/global-management/unit/list",
      element: <GlobalUnits />,
    },
    {
      permission: "",
      path: "/apps/global-management/hsn/list",
      element: <GlobalHsn />,
    },
  ],
};

export default GlobalManagementConfig;
