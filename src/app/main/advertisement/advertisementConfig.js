import AdvertisementAnalytics from "./analytics/AdvAnalytics";
import AdvertisementDashboard from "./dashboard/AdvertisementDashboard";
import AdvertisementList from "./list/AdvertisementList";
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
i18next.addResourceBundle('en', 'advertisement', en);
i18next.addResourceBundle('tr', 'advertisement', tr);
const AdvertisementConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  routes: [
    {
      path: "/apps/advertisement/list",
      element: <AdvertisementList />,
    },
    {
      path: "/apps/advertisement/dashboard",
      element: <AdvertisementDashboard />
    },
    {
      path: "/apps/advertisement/analytics/:id",
      element: <AdvertisementAnalytics />,
    },
  ],
};

export default AdvertisementConfig;
