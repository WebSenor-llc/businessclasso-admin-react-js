import PurchaseManagementDashboard from "./purchase-management-dashboard/PurchaseManagementDashboard"
import PurchaseForm from "./purchase-form/PurchaseForm";
import PurchaseList from "./PurchaseList";
import i18n from "src/i18n";
import en from "./i18n/en"
import hi from "./i18n/hi"

i18n.addResourceBundle("en", "purchase", en)
i18n.addResourceBundle("tr", "purchase", hi)

const PurchaseConfig = {
  settings: {
    layout: {
      config: {},
    },
  },

  routes: [
    {
      permission: '',
      path: '/apps/purchase-management/dashboard',
      element: <PurchaseManagementDashboard />
    },
    {
      permission: 'accounting_purchase_read',
      path: "/apps/manage-purchase/list",
      element: <PurchaseList />,
    },
    {
      permission: 'accounting_purchase_create',
      path: "/apps/manage-purchase/form",
      element: <PurchaseForm />
    },
    {
      permission: 'accounting_purchase_update',
      path: "/apps/manage-purchase/form/:purchase_id",
      element: <PurchaseForm />
    },
    {
      permission: '',
      path: '/apps/settle-purchase/form/:sell_id',
      element: <PurchaseForm />
    }
  ],
};

export default PurchaseConfig;
