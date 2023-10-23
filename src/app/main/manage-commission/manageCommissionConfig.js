import ManageCommission from "./form/ManageCommission";
import ManageCommissionForm from "./form/ManageCommissionForm";
import ManageCommissionList from "./list/ManageCommissionList";

const ManageCommissionConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  routes: [
    {
      path: "/apps/manage-commission/list",
      element: <ManageCommissionList />,
    },
    {
      path: "/apps/manage-commission/form",
      element: <ManageCommissionForm />,
    },
    {
      path: "/apps/update-manage-commission/:commission_id",
      element: <ManageCommissionForm />,
    },
    {
      path: "/apps/manage-commission",
      element: <ManageCommission />,
    }
  ],
};

export default ManageCommissionConfig;
