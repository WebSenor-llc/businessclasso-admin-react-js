import React, { lazy } from "react";
import AdminUsersList from "./list/AdminUsersList";
import AdminUserForm from "./form/AdminUserForm";
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
import { authRoles } from "src/app/auth";
i18next.addResourceBundle('en', 'admin-user', en);
i18next.addResourceBundle('tr', 'admin-user', tr);
const AdminUsersConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.admin,
  routes: [
    {
      permission: '',
      path: "/apps/admin-role/list",
      element: <AdminUsersList />,
    },
    {
      permission: '',
      path: "/apps/admin-role/form",
      element: <AdminUserForm />,
    },
    {
      permission: '',
      path: "/apps/update-admin-role/:user_id",
      element: <AdminUserForm />,
    },
  ],
};

export default AdminUsersConfig;
