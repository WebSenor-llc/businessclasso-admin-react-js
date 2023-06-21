import CreateAdForAdminForm from "./create-ad-for-admin/form/CreateAdForAdminForm";
import CreateAdForVendorForm from "./create-ad-for-vendor/form/CreateAdForVendor";
import FlashAd from "./flash-ad/FlashAd";

const CreateAdConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  routes: [
    {
      path: "/apps/create-ad-for-admin/form",
      element: <CreateAdForAdminForm />,
    },
    {
      path: "/apps/create-ad-for-vendor/form",
      element: <CreateAdForVendorForm />,
    },
    {
      path: "/apps/flash-ad",
      element: <FlashAd />,
    },
  ],
};

export default CreateAdConfig;
