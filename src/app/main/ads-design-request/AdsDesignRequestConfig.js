import AdsDesignRequestList from "./list/AdsDesignRequstList";
import AdsDesignRequestView from "./view/AdsDesignRequestView";
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
i18next.addResourceBundle('en', 'ad-design', en);
i18next.addResourceBundle('tr', 'ad-design', tr);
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
