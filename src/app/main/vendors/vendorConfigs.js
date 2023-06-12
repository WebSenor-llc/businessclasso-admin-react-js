import React from "react";
import VendorList from "./list/VendorList";
import VendorForm from "./form/VendorForm";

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
  ],
};

export default VendorConfig;
