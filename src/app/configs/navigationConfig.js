import i18next from "i18next";

import ar from "./navigation-i18n/ar";
import en from "./navigation-i18n/en";
import tr from "./navigation-i18n/tr";
import authRoles from "../auth/authRoles";

i18next.addResourceBundle("en", "navigation", en);
i18next.addResourceBundle("tr", "navigation", tr);
i18next.addResourceBundle("ar", "navigation", ar);

const navigationConfig = [
  {
    id: "dashboards",
    title: "Dashboards",
    subtitle: "Dashboard Details",
    type: "group",
    icon: "heroicons-outline:home",
    translate: "DASHBOARDS",
    children: [
      {
        id: "dashboards.dashboard",
        title: "Dashboard",
        type: "item",
        icon: "heroicons-outline:chart-bar",
        url: "/",
      },
    ],
  },
  {
    id: "divider-1",
    type: "divider",
  },
  {
    id: "roles",
    title: "Roles and Permissions",
    subtitle: "Manage Roles",
    type: "group",
    icon: "heroicons-outline:home",
    translate: "ROLES AND PERMISSIONS",
    children: [
      {
        id: "roles.roles",
        title: "Roles",
        type: "item",
        icon: "heroicons-outline:users",
        url: "/apps/role/list",
      },
      {
        id: "roles.admin",
        title: "Admin Users",
        type: "item",
        icon: "heroicons-outline:admin",
        url: "/apps/admin-role/list",
      },
    ],
  },
  {
    id: "divider-2",
    type: "divider",
  },
  {
    id: "users",
    title: "Users",
    subtitle: "Users Management",
    type: "group",
    icon: "",
    translate: "USERS",
    children: [
      {
        id: "users.vendors",
        title: "Vendors",
        type: "item",
        icon: "heroicons-outline:users",
        url: "/apps/vendor/list",
      },
      {
        id: "users.customers",
        title: "Customers",
        type: "item",
        icon: "heroicons-outline:user-group",
        url: "/apps/customer/list",
      },
    ],
  },
  {
    id: "divider-3",
    type: "divider",
  },
  {
    id: "advertisement",
    title: "Manage Advertisement",
    subtitle: "Manage Advertisement",
    type: "group",
    icon: "heroicons-outline:home",
    translate: "MANAGE ADVERTISEMENT",
    children: [
      {
        id: "advertisement.commission",
        title: "Manage Commission",
        type: "item",
        icon: "heroicons-outline:currency-rupee",
        url: "/apps/manage-commission/list",
      },
      {
        id: "advertisement.adv",
        title: "Advertisement",
        type: "collapse",
        icon: "heroicons-outline:advertisement",
        children: [
          {
            id: "advertisement.adv",
            title: "Create Ads",
            type: "item",
            url: "/apps/create-ad/form",
          },
          {
            id: "advertisement.adv",
            title: "Ongoing Ads",
            type: "item",
            url: "/apps/advertisement/list",
          },
          {
            id: "advertisement.rprt",
            title: "Reported Ads",
            type: "item",
            url: "/apps/reported-ad/list",
          },
          {
            id: "advertisement.stp",
            title: "Stop/Pause Ads",
            type: "item",
            url: "/apps/stop-pause-ad/list",
          },
          {
            id: "advertisement.hide",
            title: "Hide Review",
            type: "item",
            url: "/apps/hide-review/list",
          },
          {
            id: "advertisement.history",
            title: "Ad History",
            type: "item",
            url: "/apps/ad-history/list",
          },
        ],
      },
    ],
  },
  {
    id: "divider-4",
    type: "divider",
  },
  {
    id: "auth",
    title: "Auth",
    type: "group",
    icon: "verified_user",
    children: [
      {
        id: "sign-in",
        title: "Sign in",
        type: "item",
        url: "sign-in",
        auth: authRoles.onlyGuest,
        icon: "lock",
      },
      {
        id: "register",
        title: "Register",
        type: "item",
        url: "register",
        auth: authRoles.onlyGuest,
        icon: "person_add",
      },
      {
        id: "sign-out",
        title: "Sign out",
        type: "item",
        auth: authRoles.user,
        url: "sign-out",
        icon: "exit_to_app",
      },
    ],
  },
];

export default navigationConfig;
