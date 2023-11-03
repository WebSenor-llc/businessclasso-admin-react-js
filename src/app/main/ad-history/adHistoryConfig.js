import AdHistoryList from "./list/AdHistoryList";
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
i18next.addResourceBundle('en', 'ad-history', en);
i18next.addResourceBundle('tr', 'ad-history', tr);
const AdHistoryConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  routes: [
    {
      path: "/apps/ad-history/list",
      element: <AdHistoryList />,
    },
  ],
};

export default AdHistoryConfig;
