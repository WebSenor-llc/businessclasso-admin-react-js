import { authRoles } from "src/app/auth";
import HelpVideosList from "./list/HelpVideosList";
import HelpVideosForm from "./form/HelpVideosForm";
import i18next from "i18next";
import en from "./i18n/en";
import hi from "./i18n/hi";

i18next.addResourceBundle("en", "help-videos", en);
i18next.addResourceBundle("tr", "help-videos", hi);

const HelpVideosConfig = {
  settings: {
    config: {
      layout: {},
    },
  },
  auth: authRoles.admin,
  routes: [
    {
      permission: "",
      path: "/apps/help-videos/list",
      element: <HelpVideosList />,
    },
    {
      permission: "",
      path: "/apps/help-videos/form",
      element: <HelpVideosForm />,
    },
    {
      permission: "",
      path: "/apps/help-videos/form/:id",
      element: <HelpVideosForm />,
    },
  ],
};

export default HelpVideosConfig;
