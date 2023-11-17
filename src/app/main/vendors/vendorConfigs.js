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
import { authRoles } from "src/app/auth";
i18next.addResourceBundle('en', 'vendor', en);
i18next.addResourceBundle('tr', 'vendor', tr);
const VendorConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.admin,
  routes: [
    {
      permission: '',
      path: "/apps/partner/list",
      element: <VendorList />,
    },
    {
      permission: '',
      path: "/apps/partner/form",
      element: <VendorForm />,
    },
    {
      permission: '',
      path: "/apps/update-partner/:vendor_id",
      element: <VendorForm />,
    },
    {
      permission: '',
      path: "/apps/partner-business/:partner_id",
      element: <VendorStoreList />,
    },
    {
      permission: '',
      path: "/apps/partner-view/:vendor_id",
      element: <VendorView />,
    },
    { 
      permission: '',
      path: "/apps/partner-store/:store_id",
      element: <VendorStoreView />,
    },
    {
      permission: '',
      path: "/apps/partner-store-form",
      element: <VendorStoreForm />,
    },
    {
      permission: '',
      path: "/apps/partner-store-update/:store_id",
      element: <VendorStoreForm />,
    },
  ],
};

export default VendorConfig;
