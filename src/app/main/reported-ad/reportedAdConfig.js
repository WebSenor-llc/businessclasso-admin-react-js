import ReportedAdList from "./list/ReportedAdList";
import i18next from 'i18next';
import { authRoles } from "src/app/auth";
import en from "../create-ad/i18n/en"
import hi from "../create-ad/i18n/hi"

i18next.addResourceBundle('en', 'created-adv', en);
i18next.addResourceBundle('tr', 'created-adv', hi);

const ReportedAdConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.admin,
  routes: [
    {
      permission: 'view_reported_advertisement',
      path: "/apps/reported-ad/list",
      element: <ReportedAdList />,
    },
  ],
};

export default ReportedAdConfig;
