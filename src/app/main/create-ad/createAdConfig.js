import { authRoles } from "src/app/auth";
import CreateAdForAdminForm from "./create-ad-for-admin/form/CreateAdForAdminForm";
import AdminAdList from "./create-ad-for-admin/list/AdminAdList";
import CreateAdForVendorForm from "./create-ad-for-vendor/form/CreateAdForVendor";
import VendorAdList from "./create-ad-for-vendor/list/VendorAdList";
import FlashAdForm from "./flash-ad/form/FlashAdForm";
import FlashAdList from "./flash-ad/list/FlashAdList";
import i18n from "src/i18n";
import en from './i18n/en';
import hi from "./i18n/hi"

i18n.addResourceBundle('en', 'create-adv', en);
i18n.addResourceBundle('tr', 'create-adv', hi);

const CreateAdConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.admin,
  routes: [
    {
      permission: 'admin_advertisement_create',
      path: "/apps/create-ad-for-admin/form",
      element: <CreateAdForAdminForm />,
    },
    {
      permission: 'view_admin_advertisement',
      path: "/apps/advertisement/admin/list",
      element: <AdminAdList />
    },
    {
      permission: 'admin_advertisement_update',
      path: "/apps/create-ad-for-admin/form/:admin_ad_id",
      element: <CreateAdForAdminForm />,
    },
    {
      permission: 'partner_advertisement_create',
      path: "/apps/create-ad-for-partner/form",
      element: <CreateAdForVendorForm />,
    },
    {
      permission: 'view_partner_advertisement',
      path: "/apps/advertisement/partner/list",
      element: <VendorAdList />,
    },
    {
      permission: 'partner_advertisement_update',
      path: "/apps/create-ad-for-partner/form/:vendor_ad_id",
      element: <CreateAdForVendorForm />,
    },
    {
      permission: 'flash_advertisement_create',
      path: "/apps/create-flash-ad/form",
      element: <FlashAdForm />
    },
    {
      permission: 'flash_advertisement_update',
      path: "/apps/create-flash-ad/form/:flash_ad_id",
      element: <FlashAdForm />
    },
    {
      permission: 'view_flash_advertisement',
      path: "/apps/advertisement/flash/list",
      element: <FlashAdList />
    }
  ],
};

export default CreateAdConfig;
