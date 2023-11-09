import i18next from "i18next";

import ar from "./navigation-i18n/ar";
import en from "./navigation-i18n/en";
import tr from "./navigation-i18n/tr";
import authRoles from "../auth/authRoles";
i18next.addResourceBundle('en', 'navigation', en);
i18next.addResourceBundle('tr', 'navigation', tr);
/* i18next.addResourceBundle('ar', 'navigation', ar); */

const navigationConfig = [
  {
    id: "dashboards",
    title: "Dashboards",
    subtitle: "Dashboard Details",
    subtitle_translate: "DASHBOARDDETAILS",
    type: "group",
    icon: "heroicons-outline:home",
    translate: 'DASHBOARDS',
    children: [
      {
        id: "dashboards.dashboard",
        title: "Dashboard",
        translate: 'DASHBOARDS',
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
    subtitle_translate: "MANAGEROLES",
    type: "group",
    icon: "heroicons-outline:home",
    translate: "ROLESANDPERMISSIONS",
    children: [
      {
        id: "roles.roles",
        title: "Roles",
        type: "item",
        translate: "ROLES",
        icon: "heroicons-outline:users",
        url: "/apps/role/list",
      },
      {
        id: "roles.admin",
        title: "Admin Users",
        type: "item",
        translate: "ADMINUSERS",
        icon: "heroicons-outline:admin",
        url: "/apps/admin-role/list",
      },
      {
        id: "roles.agents",
        title: "Promoters",
        translate: "PROMOTERS",
        type: "item",
        icon: "heroicons-outline:agent",
        url: "/apps/promoters/list",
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
    subtitle_translate: "USERMANAGEMENT",
    type: "group",
    icon: "",
    translate: "USERS",
    children: [
      {
        id: "users.vendors",
        title: "Partners",
        type: "collapse",
        translate: "PARTNERS",
        icon: "heroicons-outline:users",
        children: [
          {
            id: "users.vendors",
            title: "Dashboard",
            type: "item",
            translate: "DASHBOARDS",
            // icon: "heroicons-outline:users",
            url: "/apps/seller/dashboard",
          },
          {
            id: "users.vendors",
            title: "Partners",
            type: "item",
            translate: "PARTNERS",
            // icon: "heroicons-outline:users",
            url: "/apps/partner/list",
          },
        ]
      },
      {
        id: "users.customers",
        title: "Customers",
        type: "collapse",
        icon: "heroicons-outline:user-group",
        translate: "CUSTOMERS",
        children: [
          {
            id: "users.customers",
            title: "Dashboard",
            translate: "DASHBOARDS",
            type: "item",
            // icon: "heroicons-outline:user-group",
            url: "/apps/customer/dashboard",
          },
          {
            id: "users.customers",
            translate: "CUSTOMERS",
            title: "Customers",
            type: "item",
            // icon: "heroicons-outline:user-group",
            url: "/apps/customer/list",
          }
        ]
      },
    ],
  },
  {
    id: "divider-2",
    type: "divider",
  },
  {
    id: "cashback",
    title: "Savings",
    subtitle: "Cashback Report Management",
    subtitle_translate: "CASHBACKREPORTMANAGEMENT",
    type: "group",
    icon: "",
    translate: "CASHBACK",
    children: [
      {
        id: "cashback.dashboard",
        title: "Dashboard",
        type: "item",
        translate: "DASHBOARDS",
        icon: "heroicons-outline:chart-bar",
        url: "/apps/cash-back/dashboard",
      },
      {
        id: "cashback.dashboard",
        title: "Cashback Report",
        translate: "CASHBACKREPORT",
        type: "item",
        icon: "heroicons-outline:currency-bangladeshi",
        url: "/apps/cashback/list",
      },
    ]
  },
  {
    id: "divider-2",
    type: "divider",
  },
  {
    id: "commission",
    title: "Commission",
    subtitle: "Commission Report Management",
    subtitle_translate: "COMMISSIONREPORTMANAGEMENT",
    type: "group",
    icon: "",
    translate: "COMMISSION",
    children: [
      {
        id: "commission.dashboard",
        title: "Dashboard",
        type: "item",
        icon: "heroicons-outline:chart-bar",
        translate: "DASHBOARDS",
        url: "/apps/commission/dashboard",
      },
      {
        id: "commission.dashboard",
        title: "Commission Report",
        translate: "COMMISSIONREPORT",
        type: "item",
        icon: "heroicons-outline:currency-bangladeshi",
        url: "/apps/commission/list",
      },
    ]
  },
  {
    id: "divider-2",
    type: "divider",
  },
  {
    id: "expenses",
    title: "Expenses",
    subtitle: "Expenses Report Management",
    subtitle_translate: "EXPENSESREPORTMANAGEMENT",
    type: "group",
    icon: "",
    translate: "EXPENSES",
    children: [
      {
        id: "expenses.dashboard",
        title: "Dashboard",
        translate: "DASHBOARDS",
        type: "item",
        icon: "heroicons-outline:chart-bar",
        url: "/apps/expenses/dashboard",
      },
      {
        id: "expenses.dashboard",
        title: "Expenses Report",
        translate: "EXPENSESREPORT",
        type: "item",
        icon: "heroicons-outline:ticket",
        url: "/apps/expenses/list",
      },
    ]
  },
  {
    id: "divider-2",
    type: "divider",
  },
  {
    id: "advertisement",
    title: "Manage Advertisements",
    subtitle: "Manage Advertisements",
    subtitle_translate: "MANAGEADVERTISEMENTS",
    type: "group",
    icon: "heroicons-outline:home",
    translate: "MANAGEADVERTISEMENT",
    children: [
      {
        id: "advertisement.commission",
        title: "Manage Commission",
        type: "item",
        translate: "MANAGECOMMISSION",
        icon: "heroicons-outline:currency-rupee",
        url: '/apps/manage-commission'

      },
      {
        id: "advertisement.earning",
        title: "My Earnings",
        translate: "MYEARNING",
        type: "item",
        icon: "heroicons-outline:currency-euro",
        url: "/apps/my-earnings/list",
      },
      {
        id: "advertisement.adv",
        title: "Advertisement",
        type: "collapse",
        translate: "ADVERTISEMENT",
        icon: "heroicons-outline:advertisement",
        children: [
          {
            id: "advertisement.dashboard",
            title: "Dashboard",
            type: "item",
            translate: "DASHBOARDS",
            url: "/apps/advertisement/dashboard",
          },
          {
            id: "advertisement.create",
            title: "Create Ads",
            type: "collapse",
            translate: "CREATEADS",
            children: [
              {
                id: "create-ad.admin",
                title: "Admin Advertisement",
                translate: "ADMINADVERTISEMENT",
                type: "item",
                url: "/apps/advertisement/admin/list"
              },
              {
                id: "create-ad.vendor",
                title: "Partner Advertisement",
                translate: "PARTNERADVERTISEMENT",
                type: "item",
                url: "/apps/advertisement/partner/list"
              },
              {
                id: "create-ad.flash",
                title: "Flash Advertisement",
                translate: "FLASHADS",
                type: "item",
                url: "/apps/advertisement/flash/list",
              },
            ],
          },
          // {
          //   id: "advertisement.adv",
          //   title: "Advertisements",
          //   type: "item",
          //   translate: "ADVERTISEMENTS",
          //   url: "/apps/advertisement/list",
          // },
          {
            id: "advertisement.ad-design",
            translate: "REQUESTEDADDESIGN",
            title: "Requested Ad Design",
            type: "item",
            url: "/apps/requested-ad-design/list",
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
    id: "other_services",
    title: "Other Services",
    subtitle: "Other Services",
    subtitle_translate: "OTHERSERVICES",
    type: "group",
    icon: "",
    translate: "SERVICES",
    children: [
      {
        id: "other_services.printing_service",
        title: "Printing Service",
        icon: "heroicons-outline:printer",
        translate: "PRINTINGSERVICE",
        type: "collapse",
        children: [
          {
            id: "other_services.manage_printing",
            title: "Printing Dasboard",
            type: "item",
            translate: "PRINTINGDASHBOARD",
            // icon: "heroicons-outline:chart-bar",
            url: "/apps/printing-dashboard",
          },
          {
            id: "printing_service.masters",
            translate: "PRINTINGMASTERS",
            title: "Printing Masters",
            type: "item",
            url: "/apps/manage-printing/category/list",
          },
          {
            id: "printing_service.requests",
            translate: "PRINTINGREQUESTS",
            title: "Printing Requests",
            type: "item",
            url: "/apps/manage-printing/requests/list",
          }
        ]
      },
      {
        id: "other_services.create_empty",
        title: "Create Empty QR",
        type: "item",
        translate: "CRAETEEMPTYQR",
        icon: "heroicons-outline:qr",
        url: "/apps/create-empty-qr/list",
      },
    ],
  },
  {
    id: "divider-3",
    type: "divider",
  },
  {
    id: "app-settings",
    title: "App Settings",
    subtitle: "Manage App Settings",
    subtitle_translate: "MANAGEAPPSETTINGS",
    type: "group",
    icon: "heroicons-outline:settings",
    translate: "APPSETTINGS",
    children: [
      {
        id: "meta-category.admin",
        title: "Meta Category",
        icon: "heroicons-outline:meta-category",
        type: "collapse",
        translate: "METACATEGORY",
        children: [
          {
            id: "meta-category.admin",
            title: "View Meta Category",
            translate: "VIEWMETACATEGORY",
            type: "item",
            url: '/apps/meta-category/list'

          },
          {
            id: "meta-category.admin",
            title: "View Suggestions",
            translate: "VIEWSUGGESTIONS",
            type: "item",
            url: '/apps/meta-category/suggestions/list'
          },
        ]
      },
      {
        id: "app-settings.cashback",
        title: "Manage Cashback",
        type: "item",
        translate: "MANAGECASHBACK",
        icon: "heroicons-outline:currency-rupee",
        url: "/apps/manage-cashback",
      },
      {
        id: "app-settings.config",
        title: "Manage Config",
        type: "item",
        translate: "MANAGECONFIG",
        icon: "heroicons-outline:cog",
        url: "/apps/settings/config",
      },
    ],
  },
  {
    id: "divider-5",
    type: "divider",
  },
  {
    id: "my-chats",
    title: "My Chats",
    type: "group",
    icon: "heroicons-outline:chat",
    translate: "MYCHATS",
    children: [
      {
        id: "my-chats.chats",
        title: "My Chats",
        type: "item",
        translate: "MYCHATS",
        icon: "heroicons-outline:chat",
        url: "/apps/chat",
      },
    ],
  },
  {
    id: "divider-6",
    type: "divider",
  },
  {
    id: "auth",
    title: "Auth",
    type: "group",
    translate: "AUTH",
    icon: "verified_user",
    children: [
      {
        id: "sign-in",
        title: "Sign in",
        type: "item",
        translate: "SIGNIN",
        url: "sign-in",
        auth: authRoles.onlyGuest,
        icon: "lock",
      },
      {
        id: "register",
        title: "Register",
        translate: "REGISTER",
        type: "item",
        url: "register",
        auth: authRoles.onlyGuest,
        icon: "person_add",
      },
      {
        id: "sign-out",
        title: "Sign out",
        translate: "SIGNOUT",
        type: "item",
        auth: authRoles.user,
        url: "sign-out",
        icon: "exit_to_app",
      },
    ],
  },
];

export default navigationConfig;
