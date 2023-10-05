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
      {
        id: "roles.agents",
        title: "Agents",
        type: "item",
        icon: "heroicons-outline:agent",
        url: "/apps/agent/list",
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
        type: "collapse",
        icon: "heroicons-outline:users",
        children:[
          {
            id: "users.vendors",
            title: "Dashboard",
            type: "item",
            // icon: "heroicons-outline:users",
            url: "/apps/seller/dashboard",
          },
          {
            id: "users.vendors",
            title: "Vendors",
            type: "item",
            // icon: "heroicons-outline:users",
            url: "/apps/vendor/list",
          },
        ]
      },
      {
        id: "users.customers",
        title: "Customers",
        type: "collapse",
        icon: "heroicons-outline:user-group",
        children:[
          {
            id: "users.customers",
            title: "Dashboard",
            type: "item",
            // icon: "heroicons-outline:user-group",
            url: "/apps/customer/dashboard",
           },
          {
            id: "users.customers",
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
    id: "active-users",
    title: "Active Users",
    subtitle: "Active Users Management",
    type: "group",
    icon: "",
    translate: "ACTIVE USERS",
    children: [
          {
            id: "users.dashboard",
            title: "Dashboard",
            type: "item",
            icon: "heroicons-outline:chart-bar",
            url: "/apps/active-users/dashboard",
          },
          {
            id: "users.list",
            title: "Active Users",
            type: "item",
            icon: "heroicons-outline:user",
            url: "/apps/active-users/list",
          },
    ]
  },
  {
    id: "divider-2",
    type: "divider",
  },
  {
    id: "savings",
    title: "Savings",
    subtitle: "Savings Management",
    type: "group",
    icon: "",
    translate: "SAVINGS",
    children: [
          {
            id: "savings.dashboard",
            title: "Dashboard",
            type: "item",
            icon: "heroicons-outline:chart-bar",
            url: "/apps/savings/dashboard",
          },
          {
            id: "savings.dashboard",
            title: "Savings",
            type: "item",
            icon: "heroicons-outline:currency-bangladeshi",
            url: "/apps/savings/list",
          },
    ]
  },
  {
    id: "divider-2",
    type: "divider",
  },
  {
    id: "cashback",
    title: "Savings",
    subtitle: "Cashback Management",
    type: "group",
    icon: "",
    translate: "CASHBACK",
    children: [
          {
            id: "cashback.dashboard",
            title: "Dashboard",
            type: "item",
            icon: "heroicons-outline:chart-bar",
            url: "/apps/cash-back/dashboard",
          },
          {
            id: "cashback.dashboard",
            title: "Cashback",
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
    subtitle: "Commission Management",
    type: "group",
    icon: "",
    translate: "COMMISSION",
    children: [
          {
            id: "commission.dashboard",
            title: "Dashboard",
            type: "item",
            icon: "heroicons-outline:chart-bar",
            url: "/apps/commission/dashboard",
          },
          {
            id: "commission.dashboard",
            title: "Commission",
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
    subtitle: "Expenses Management",
    type: "group",
    icon: "",
    translate: "EXPENSES",
    children: [
          {
            id: "expenses.dashboard",
            title: "Dashboard",
            type: "item",
            icon: "heroicons-outline:chart-bar",
            url: "/apps/expenses/dashboard",
          },
          {
            id: "expenses.dashboard",
            title: "Expenses",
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
    id: "payments",
    title: "Payments",
    subtitle: "Payment Management",
    type: "group",
    icon: "",
    translate: "PAYMENT",
    children: [
          {
            id: "payment.dashboard",
            title: "Dashboard",
            type: "item",
            icon: "heroicons-outline:chart-bar",
            url: "/apps/payment/dashboard",
          },
          {
            id: "payment.dashboard",
            title: "Payment",
            type: "item",
            icon: "heroicons-outline:currency-dollar",
            url: "/apps/payment/list",
          },
    ]
  },
  {
    id: "divider-3",
    type: "divider",
  },
  {
    id: "advertisement",
    title: "Manage Advertisements",
    subtitle: "Manage Advertisements",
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
        id: "advertisement.earning",
        title: "My Earnings",
        type: "item",
        icon: "heroicons-outline:currency-euro",
        url: "/apps/my-earnings/list",
      },
      {
        id: "advertisement.adv",
        title: "Advertisement",
        type: "collapse",
        icon: "heroicons-outline:advertisement",
        children: [
          {
            id: "advertisement.dashboard",
            title: "Dashboard",
            type: "item",
            url: "/apps/advertisement/dashboard",
          },
          {
            id: "advertisement.create",
            title: "Create Ads",
            type: "collapse",
            children: [
              {
                id: "create-ad.admin",
                title: "Create Ad For Admin",
                type: "item",
                url: "/apps/create-ad-for-admin/form",
              },
              {
                id: "create-ad.vendor",
                title: "Create Ad For Vendor",
                type: "item",
                url: "/apps/create-ad-for-vendor/form",
              },
              {
                id: "create-ad.flash",
                title: "Flash Ads",
                type: "item",
                url: "/apps/create-flash-ad/form",
              },
            ],
          },
          {
            id: "advertisement.adv",
            title: "Advertisements",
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
          {
            id: "advertisement.ad-design",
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
    type: "group",
    icon: "",
    translate: "SERVICES",
    children: [
      {
        id: "other_services.printing_service",
        title: "Printing Service",
        icon: "heroicons-outline:printer",
        type: "collapse",
        children: [
          {
            id: "other_services.manage_printing",
            title: "Printing Dasboard",
            type: "item",
            // icon: "heroicons-outline:chart-bar",
            url: "/apps/printing-dashboard",
          },
          {
            id: "printing_service.category",
            title: "Printing Categories",
            type: "item",
            url: "/apps/manage-printing/category/list",
          },
          {
            id: "printing_service.requests",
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
    type: "group",
    icon: "heroicons-outline:settings",
    translate: "APP SETTINGS",
    children: [
      {
        id: "meta-category.admin",
        title: "Meta Category",
        icon: "heroicons-outline:currency-rupee",
        type: "item",
        url: '/apps/meta-category/list'
        // children: [
        //   {
        //     id: "interests.admin",
        //     title: "Interests",
        //     type: "item",
        //     url: "/apps/meta-category/interests-list?type=Interests",
        //   },
        //   {
        //     id: "occupation.admin",
        //     title: "Occupation",
        //     type: "item",
        //     url: "/apps/meta-category/occupation-list?type=Occupation",
        //   },
        //   {
        //     id: "gender.admin",
        //     title: "Gender",
        //     type: "item",
        //     url: "/apps/meta-category/gender-list?type=Gender",
        //   },
        //   {
        //     id: "income_group.admin",
        //     title: "Income group",
        //     type: "item",
        //     url: "/apps/meta-category/income-list?type=Income group",
        //   },
        //   {
        //     id: "religion.admin",
        //     title: "Religion",
        //     type: "item",
        //     url: "/apps/meta-category/religion-list?type=religion",
        //   },
        //   {
        //     id: "qualification.admin",
        //     title: "Qualification",
        //     type: "item",
        //     url: "/apps/meta-category/qualification-list?type=qualification",
        //   },
        //   {
        //     id: "business_nature.admin",
        //     title: "Business Nature",
        //     type: "item",
        //     url: "/apps/meta-category/business-nature-list?type=business_nature",
        //   },
        //   {
        //     id: "type_of_ownership.admin",
        //     title: "Type Of Ownership",
        //     type: "item",
        //     url: "/apps/meta-category/ownership-list?type=type_of_ownership",
        //   },
        //   {
        //     id: "business_category.admin",
        //     title: "Business Category",
        //     type: "item",
        //     url: "/apps/meta-category/business-list?type=business_category",
        //   },
        // ],
      },
      {
        id: "app-settings.cashback",
        title: "Manage Cashback",
        type: "item",
        icon: "heroicons-outline:currency-rupee",
        url: "/apps/manage-cashback/list",
      },
    ],
  },
  {
    id: "divider-5",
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
