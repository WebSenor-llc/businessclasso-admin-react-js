import CreateAdForAdminForm from "./create-ad-for-admin/form/CreateAdForAdminForm";
import CreateAdForVendorForm from "./create-ad-for-vendor/form/CreateAdForVendor";
import FlashAdForm from "./flash-ad/form/FlashAdForm";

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
      path: "/apps/create-ad-for-partner/form",
      element: <CreateAdForVendorForm />,
    },
    {
      path: "/apps/create-ad-for-partner/form/:vendor_ad_id",
      element: <CreateAdForVendorForm />,
    },
    {
      path: "/apps/create-flash-ad/form",
      element: <FlashAdForm />
    },
    {
      path: "/apps/create-flash-ad/form/:flash_ad_id",
      element: <FlashAdForm />
    }
  ],
};

export default CreateAdConfig;
