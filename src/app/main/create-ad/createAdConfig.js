import CreateAdForAdminForm from "./create-ad-for-admin/form/CreateAdForAdminForm";
import CreateAdForVendorForm from "./create-ad-for-vendor/form/CreateAdForVendor";
import FlashAdForm from "./flash-ad/form/FlashAdForm";
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
i18next.addResourceBundle('en', 'create-ad-config', en);
i18next.addResourceBundle('tr', 'create-ad-config', tr);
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
