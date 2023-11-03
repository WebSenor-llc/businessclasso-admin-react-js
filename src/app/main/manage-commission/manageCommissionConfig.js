import ManageCommission from "./form/ManageCommission";
import ManageCommissionForm from "./form/ManageCommissionForm";
import ManageCommissionList from "./list/ManageCommissionList";
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
i18next.addResourceBundle('en', 'manage-commission', en);
i18next.addResourceBundle('tr', 'manage-commission', tr);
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
