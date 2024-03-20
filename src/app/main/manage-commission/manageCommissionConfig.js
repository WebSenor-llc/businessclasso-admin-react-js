import ManageCommission from "./form/ManageCommission";
import ManageCommissionForm from "./form/ManageCommissionForm";
import ManageCommissionList from "./list/ManageCommissionList";
import en from './i18n/en';
import hi from './i18n/hi';
import i18next from 'i18next';
import { authRoles } from "src/app/auth";

i18next.addResourceBundle('en', 'manage-commission', en);
i18next.addResourceBundle('tr', 'manage-commission', hi);

const ManageCommissionConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.admin,
  routes: [
    {
      permission: '',
      path: "/apps/manage-commission/list",
      element: <ManageCommissionList />,
    },
    {
      permission: '',
      path: "/apps/manage-commission/form",
      element: <ManageCommissionForm />,
    },
    {
      permission: '',
      path: "/apps/update-manage-commission/:commission_id",
      element: <ManageCommissionForm />,
    },
    {
      permission: 'sidebar_commission_management',
      path: "/apps/manage-commission",
      element: <ManageCommission />,
    }
  ],
};

export default ManageCommissionConfig;
