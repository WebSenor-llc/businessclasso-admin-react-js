import AdvertisementAnalytics from "./analytics/AdvAnalytics";
import AdvertisementDashboard from "./dashboard/AdvertisementDashboard";
import AdvertisementList from "./list/AdvertisementList";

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
