import React, { lazy } from "react";
import AdminUsersList from "./list/AdminUsersList";
import AdminUserForm from "./form/AdminUserForm";

const AdminUsersConfig = {
  settings: {
    laylout: {
      config: {},
    },
  },
  routes: [
    {
      path: "/apps/admin-role/list",
      element: <AdminUsersList />,
    },
    {
      path: "/apps/admin-role/form",
      element: <AdminUserForm />,
    },
    {
      path: "/apps/update-admin-role/:user_id",
      element: <AdminUserForm />,
    },
  ],
};

export default AdminUsersConfig;
