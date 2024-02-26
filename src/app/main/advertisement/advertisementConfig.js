import AdvertisementAnalytics from "./analytics/AdvAnalytics";
import AdvertisementDashboard from "./dashboard/AdvertisementDashboard";
import AdvertisementList from "./list/AdvertisementList";
import en from './i18n/en';
import hi from './i18n/hi';
import i18next from 'i18next';
import { authRoles } from "src/app/auth";

i18next.addResourceBundle('en', 'advertisement', en);
i18next.addResourceBundle('hi', 'advertisement', hi);

const AdvertisementConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.admin,
  routes: [
    {
      permission: '',
      path: "/apps/advertisement/list",
      element: <AdvertisementList />,
    },
    {
      permission: '',
      path: "/apps/advertisement/dashboard",
      element: <AdvertisementDashboard />
    },
    {
      permission: '',
      path: "/apps/advertisement/analytics/:campaign_name/:id",
      element: <AdvertisementAnalytics />,
    },
  ],
};

export default AdvertisementConfig;
