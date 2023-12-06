import AdsDesignRequestList from "./list/AdsDesignRequstList";
import AdsDesignRequestView from "./view/AdsDesignRequestView";
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
import { authRoles } from "src/app/auth";
i18next.addResourceBundle('en', 'ad-design', en);
i18next.addResourceBundle('tr', 'ad-design', tr);
const AdsDesignRequestConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.admin,
  routes: [
    {
      path: "/apps/ads-design-request/list",
      element: <AdsDesignRequestList />,
      permission: ''
    },
    {
      path: "/apps/ads-design-request/view/:design_id",
      element: <AdsDesignRequestView />,
      permission: ''
    },
  ],
};

export default AdsDesignRequestConfig;
