import AdvertisementAnalytics from "./analytics/AdvAnalytics";
import AdvertisementDashboard from "./dashboard/AdvertisementDashboard";
import AdvertisementList from "./list/AdvertisementList";
import en from '../create-ad/i18n/en';
import hi from "../create-ad/i18n/hi"
import i18next from 'i18next';
import { authRoles } from "src/app/auth";

i18next.addResourceBundle('en', 'create-adv', en);
i18next.addResourceBundle('hi', 'create-adv', hi);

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
