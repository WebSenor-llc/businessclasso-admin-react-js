import { authRoles } from "src/app/auth";
import i18next from "i18next";
import AdminDevicesList from "./list/AdminDevicesList";
import en from "./i18n/en"

i18next.addResourceBundle("en", "admin-devices", en);

const AdminDevicesConfig = {
  settings: {
    config: {
      layout: {},
    },
  },
  auth: authRoles.admin,
  routes: [
    {
      permission: "",
      path: "/apps/admin-devices/list",
      element: <AdminDevicesList />,
    },
  ],
};

export default AdminDevicesConfig;
