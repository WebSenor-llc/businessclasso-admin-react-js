import React from "react";
import { lazy } from "react";
import Role from "./list/RoleList";
import RoleForm from "./form/RoleForm";
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
import { authRoles } from "src/app/auth";
i18next.addResourceBundle('en', 'role', en);
i18next.addResourceBundle('tr', 'role', tr);
const RoleConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.admin,
  routes: [
    {
      permission: '',
      path: "/apps/role/list",
      element: <Role />,
    },

    {
      permission: '',
      path: "/apps/role/form",
      element: <RoleForm />,
    },
    {
      permission: '',
      path: "/apps/update-role/:role_id",
      element: <RoleForm />,
    },
  ],
};

export default RoleConfig;
