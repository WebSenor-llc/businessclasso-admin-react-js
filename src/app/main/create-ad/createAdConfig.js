import { authRoles } from "src/app/auth";
import CreateAdForAdminForm from "./create-ad-for-admin/form/CreateAdForAdminForm";
import AdminAdList from "./create-ad-for-admin/list/AdminAdList";
import CreateAdForVendorForm from "./create-ad-for-vendor/form/CreateAdForVendor";
import VendorAdList from "./create-ad-for-vendor/list/VendorAdList";
import FlashAdForm from "./flash-ad/form/FlashAdForm";
import FlashAdList from "./flash-ad/list/FlashAdList";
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
  auth: authRoles.admin,
  routes: [
    {
      permission: '',
      path: "/apps/create-ad-for-admin/form",
      element: <CreateAdForAdminForm />,
    },
    {
      permission: '',
      path: "/apps/advertisement/admin/list",
      element: <AdminAdList />
    },
    {
      permission: '',
      path: "/apps/create-ad-for-admin/form/:admin_ad_id",
      element: <CreateAdForAdminForm />,
    },
    {
      permission: '',
      path: "/apps/create-ad-for-partner/form",
      element: <CreateAdForVendorForm />,
    },
    {
      permission: '',
      path: "/apps/advertisement/partner/list",
      element: <VendorAdList />,
    },
    {
      permission: '',
      path: "/apps/create-ad-for-partner/form/:vendor_ad_id",
      element: <CreateAdForVendorForm />,
    },
    {
      permission: '',
      path: "/apps/create-flash-ad/form",
      element: <FlashAdForm />
    },
    {
      permission: '',
      path: "/apps/create-flash-ad/form/:flash_ad_id",
      element: <FlashAdForm />
    },
    {
      permission: '',
      path: "/apps/advertisement/flash/list",
      element: <FlashAdList />
    }
  ],
};

export default CreateAdConfig;
