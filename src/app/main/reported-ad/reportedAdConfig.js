import ReportedAdList from "./list/ReportedAdList";
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
i18next.addResourceBundle('en', 'reported-ad', en);
i18next.addResourceBundle('tr', 'reported-ad', tr);
const ReportedAdConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  routes: [
    {
      path: "/apps/reported-ad/list",
      element: <ReportedAdList />,
    },
  ],
};

export default ReportedAdConfig;
