import React from "react";
import AdminUsersList from "./list/AdminUsersList";
import AdminUserForm from "./form/AdminUserForm";
import en from './i18n/en';
import hi from './i18n/hi';
import i18next from 'i18next';
import { authRoles } from "src/app/auth";

i18next.addResourceBundle('en', 'admin-user', en);
i18next.addResourceBundle('tr', 'admin-user', hi);

const AdminUsersConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.admin,
  routes: [
    {
      permission: 'sidebar_admin_users',
      path: "/apps/admin-role/list",
      element: <AdminUsersList />,
    },
    {
      permission: 'admin_user_create',
      path: "/apps/admin-role/form",
      element: <AdminUserForm />,
    },
    {
      permission: 'admin_user_create',
      path: "/apps/update-admin-role/:user_id",
      element: <AdminUserForm />,
    },
  ],
};

export default AdminUsersConfig;
