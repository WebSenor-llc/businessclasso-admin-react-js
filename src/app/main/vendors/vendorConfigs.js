import React from "react";
import VendorList from "./list/VendorList";
import VendorForm from "./form/VendorForm";
import VendorView from "./vendor-view/VendorView";
import VendorStoreView from "./vendor-view/vendor-store/VendorStoreView";
import VendorStoreForm from "./vendor-view/vendor-store/VendorStoreForm";
import VendorStoreList from "./list/VendorStoreList";
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
i18next.addResourceBundle('en', 'vendor', en);
i18next.addResourceBundle('tr', 'vendor', tr);
const VendorConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  routes: [
    {
      path: "/apps/partner/list",
      element: <VendorList />,
    },
    {
      path: "/apps/partner/form",
      element: <VendorForm />,
    },
    {
      path: "/apps/update-partner/:vendor_id",
      element: <VendorForm />,
    },
    {
      path: "/apps/partner-business/:partner_id",
      element: <VendorStoreList />,
    },
    {
      path: "/apps/partner-view/:vendor_id",
      element: <VendorView />,
    },
    { 
      path: "/apps/partner-store/:store_id",
      element: <VendorStoreView />,
    },
    {
      path: "/apps/partner-store-form",
      element: <VendorStoreForm />,
    },
    {
      path: "/apps/partner-store-update/:store_id",
      element: <VendorStoreForm />,
    },
  ],
};

export default VendorConfig;
