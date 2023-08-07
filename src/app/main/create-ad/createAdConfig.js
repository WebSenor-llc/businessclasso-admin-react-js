import CreateAdForAdminForm from "./create-ad-for-admin/form/CreateAdForAdminForm";
import CreateAdForVendorForm from "./create-ad-for-vendor/form/CreateAdForVendor";
import FlashAd from "./flash-ad/FlashAd";
import CreateFlashAdForm from "./flash-ad/form/CreateFlashAd";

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
      path: "/apps/create-ad-for-admin/form/:admin_ad_id",
      element: <CreateAdForAdminForm />,
    },
    {
      path: "/apps/create-ad-for-vendor/form",
      element: <CreateAdForVendorForm />,
    },
    {
      path: "/apps/create-ad-for-vendor/form/:vendor_ad_id",
      element: <CreateAdForVendorForm />,
    },
    {
      path: "/apps/create-flash-ad/form",
      element: <CreateFlashAdForm />,
    },
  ],
};

export default CreateAdConfig;
