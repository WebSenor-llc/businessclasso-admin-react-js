import AdsDesignRequestList from "./list/AdsDesignRequstList";
import AdsDesignRequestView from "./view/AdsDesignRequestView";

const AdsDesignRequestConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  routes: [
    {
      path: "/apps/ads-design-request/list",
      element: <AdsDesignRequestList />,
    },
    {
      path: "/apps/ads-design-request/view/:design_id",
      element: <AdsDesignRequestView />,
    },
  ],
};

export default AdsDesignRequestConfig;
