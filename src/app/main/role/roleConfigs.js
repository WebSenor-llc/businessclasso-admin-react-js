import React from "react";
import Role from "./list/RoleList";
import RoleForm from "./form/RoleForm";
import en from './i18n/en';
import hi from './i18n/hi';
import i18next from 'i18next';
import { authRoles } from "src/app/auth";

i18next.addResourceBundle('en', 'role', en);
i18next.addResourceBundle('tr', 'role', hi);

const RoleConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.admin,
  routes: [
    {
      permission: 'sidebar_roles',
      path: "/apps/role/list",
      element: <Role />,
    },

    {
      permission: 'admin_role_create',
      path: "/apps/role/form",
      element: <RoleForm />,
    },
    {
      permission: 'admin_role_update',
      path: "/apps/update-role/:role_id",
      element: <RoleForm />,
    },
  ],
};

export default RoleConfig;
