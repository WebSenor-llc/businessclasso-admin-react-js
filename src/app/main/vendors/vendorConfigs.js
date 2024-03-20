import i18next from 'i18next';
import { authRoles } from "src/app/auth";
import VendorForm from "./form/VendorForm";
import en from './i18n/en';
import hi from './i18n/hi';
import VendorList from "./list/VendorList";
import VendorStoreList from "./list/VendorStoreList";
import VendorView from "./vendor-view/VendorView";
import VendorStoreForm from "./vendor-view/vendor-store/VendorStoreForm";
import VendorStoreView from "./vendor-view/vendor-store/VendorStoreView";
import PartnerReview from "./vendor-view/vendor-store/vendor-cashback/PartnerReview";
import VendorAllCashback from "./vendor-view/vendor-store/vendor-cashback/VendorAllCashback";
import VendorPendingCashback from "./vendor-view/vendor-store/vendor-cashback/VendorPendingCashback";
import ViewCustomerStatisticsList from './vendor-view/vendor-store/vendor-cashback/ViewCustomerStatisticsList';
import ViewProductStatisticsList from './vendor-view/vendor-store/vendor-cashback/ViewProductStatisticsList';
import ViewSuppliersStatisticsList from './vendor-view/vendor-store/vendor-cashback/ViewSuppliersStatisticsList';

i18next.addResourceBundle('en', 'vendor', en);
i18next.addResourceBundle('tr', 'vendor', hi);

const VendorConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.admin,
  routes: [
    {
      permission: 'partner_user_read',
      path: "/apps/partner/list",
      element: <VendorList />,
    },
    {
      permission: 'partner_user_create',
      path: "/apps/partner/form",
      element: <VendorForm />,
    },
    {
      permission: 'partner_user_update',
      path: "/apps/update-partner/:vendor_id",
      element: <VendorForm />,
    },
    {
      permission: '',
      path: "/apps/partner-business/:partner_id",
      element: <VendorStoreList />,
    },
    {
      permission: 'partner_user_view',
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
    {
      permission: '',
      path: "/apps/partner-all-cashback-list/:store_id",
      element: <VendorAllCashback />,
    },
    {
      permission: '',
      path: "/apps/partner-pending-cashback-list/:store_id",
      element: <VendorPendingCashback />,
    },
    {
      permission: '',
      path: "/apps/partner-reviews-list/:store_id",
      element: <PartnerReview />,
    },
    {
      permission: '',
      path: "/apps/partner-store-statistics/total-product",
      element: <ViewProductStatisticsList />,
    },
    {
      permission: '',
      path: "/apps/partner-store-statistics/total-customer",
      element: <ViewCustomerStatisticsList />,
    },
    {
      permission: '',
      path: "/apps/partner-store-statistics/total-suppliers",
      element: <ViewSuppliersStatisticsList />,
    },
  ],
};

export default VendorConfig;
