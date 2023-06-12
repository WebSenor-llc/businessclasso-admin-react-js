import React from "react";
import { lazy } from "react";
import Role from "./list/RoleList";
import RoleForm from "./form/RoleForm";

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
