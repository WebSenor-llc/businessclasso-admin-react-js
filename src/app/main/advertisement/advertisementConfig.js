import AdvertisementAnalytics from "./analytics/AdvAnalytics";
import AdvertisementDashboard from "./dashboard/AdvertisementDashboard";
import AdvertisementList from "./list/AdvertisementList";
import i18n from "src/i18n";
import en from '../create-ad/i18n/en';
import hi from "../create-ad/i18n/hi"
import { authRoles } from "src/app/auth";

i18n.addResourceBundle('en', 'create-adv', en);
i18n.addResourceBundle('tr', 'create-adv', hi);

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
      permission: 'advertisement_dashboard_read',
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
