import React from "react";
import { lazy } from "react";
import Role from "./list/RoleList";
import RoleForm from "./form/RoleForm";
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
i18next.addResourceBundle('en', 'role', en);
i18next.addResourceBundle('tr', 'role', tr);
const RoleConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  routes: [
    {
      path: "/apps/role/list",
      // exact: true,
      // permission: 'admin_roles_read',
      element: <Role />,
      //   component: React.lazy(() => import("./list/RoleList")),
    },

    {
      path: "/apps/role/form",
      // exact: true,
      // permission: 'admin_roles_create',
      //   component: React.lazy(() => import("./form/RoleForm")),
      element: <RoleForm />,
    },
    {
      path: "/apps/update-role/:role_id",
      // exact: true,
      // permission: 'admin_roles_update',
      //   component: React.lazy(() => import("./form/RoleForm")),
      element: <RoleForm />,
    },
  ],
};

export default RoleConfig;
