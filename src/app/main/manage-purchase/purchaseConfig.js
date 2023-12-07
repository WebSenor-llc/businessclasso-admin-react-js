import PurchaseManagementDashboard from "./purchase-management-dashboard/PurchaseManagementDashboard"
import PurchaseForm from "./purchase-form/PurchaseForm";
import PurchaseList from "./PurchaseList";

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
      permission: '',
      path: "/apps/manage-purchase/list",
      element: <PurchaseList />,
    },
    {
      permission: '',
      path: "/apps/manage-purchase/form",
      element: <PurchaseForm />
    },
    {
      permission: '',
      path: "/apps/manage-purchase/form/:purchase_id",
      element: <PurchaseForm />
    }
  ],
};

export default PurchaseConfig;
