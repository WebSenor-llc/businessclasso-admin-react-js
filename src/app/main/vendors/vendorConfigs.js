import React from "react";
import VendorList from "./list/VendorList";
import VendorForm from "./form/VendorForm";
import VendorView from "./vendor-view/VendorView";
import VendorStoreView from "./vendor-view/vendor-store/VendorStoreView";
import VendorStoreForm from "./vendor-view/vendor-store/VendorStoreForm";
import VendorStoreList from "./list/VendorStoreList";

const VendorConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  routes: [
    {
      path: "/apps/vendor/list",
      element: <VendorList />,
    },
    {
      path: "/apps/vendor/form",
      element: <VendorForm />,
    },
    {
      path: "/apps/update-vendor/:vendor_id",
      element: <VendorForm />,
    },
    {
      path: "/apps/partner-business/:partner_id",
      element: <VendorStoreList />,
    },
    {
      path: "/apps/vendor-view/:vendor_id",
      element: <VendorView />,
    },
    { 
      path: "/apps/vendor-store/:store_id",
      element: <VendorStoreView />,
    },
    {
      path: "/apps/vendor-store-form",
      element: <VendorStoreForm />,
    },
    {
      path: "/apps/vendor-store-update/:store_id",
      element: <VendorStoreForm />,
    },
  ],
};

export default VendorConfig;
