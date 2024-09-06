import React from "react";
import en from "./i18n/en";
import hi from "./i18n/hi";
import i18next from "i18next";
import { authRoles } from "src/app/auth";
import CMSList from "./CMSList";
import CMSForm from "./CMSForm";

i18next.addResourceBundle("en", "cms", en);
i18next.addResourceBundle("tr", "cms", hi);

const CMSConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.admin,
  routes: [
    {
      permission: "sidebar_cms",
      path: "/apps/cms/list",
      element: <CMSList />,
    },
    {
      permission: "sidebar_cms",
      path: "/apps/cms/form",
      element: <CMSForm />,
    },
    {
      permission: "sidebar_cms",
      path: "/apps/cms/form/:id",
      element: <CMSForm />,
    },
  ],
};

export default CMSConfig;
