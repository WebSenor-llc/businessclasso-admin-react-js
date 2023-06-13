import React from "react";
import VendorList from "./list/VendorList";
import VendorForm from "./form/VendorForm";
import VendorView from "./vendor-view/VendorView"
import VendorStoreView from "./vendor-view/vendor-store/VendorStoreView";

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
      path: "/apps/vendor-view/:vendor_id",
      element: <VendorView />
    },
    {
      path: '/apps/vendor-store/:store_id',
      element: <VendorStoreView />
    },
    {
      name: "/apps/vendor-store-update/:store_id",
      // element: <VendorStoreViewForm />
    }
  ],
};

export default VendorConfig;
