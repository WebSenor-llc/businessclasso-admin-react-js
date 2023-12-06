import AdHistoryList from "./list/AdHistoryList";
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
import { authRoles } from "src/app/auth";
i18next.addResourceBundle('en', 'ad-history', en);
i18next.addResourceBundle('tr', 'ad-history', tr);
const AdHistoryConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.admin,
  routes: [
    {
      permission: '',
      path: "/apps/ad-history/list",
      element: <AdHistoryList />,
    },
  ],
};

export default AdHistoryConfig;
