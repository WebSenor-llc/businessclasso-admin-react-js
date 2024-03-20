import { authRoles } from "src/app/auth";
import ManageCashback from "./ManageCashback";
const { default: ManageCashbackForm } = require("./form/ManageCashbackForm");
const { default: ManageCashbackList } = require("./list/ManageCashbackList");
import en from './i18n/en';
import hi from './i18n/hi';
import i18next from 'i18next';

i18next.addResourceBundle('en', 'manage-cashback', en);
i18next.addResourceBundle('tr', 'manage-cashback', hi);

const ManageCashbackConfig = {
    settings: {
        layout: {
            config: {},
        },
    },
    auth: authRoles.admin,
    routes: [
        {
            path: "/apps/manage-cashback/list",
            element: <ManageCashbackList />,
            permission: ''
        },
        {
            path: "/apps/manage-cashback/form",
            element: <ManageCashbackForm />,
            permission: ''
        },
        {
            path: "/apps/update-manage-cashback/:cashback_id",
            element: <ManageCashbackForm />,
            permission: ''
        },
        {
            path: '/apps/manage-cashback',
            element: <ManageCashback />,
            permission: 'sidebar_cashback_management'
        }
    ],
};

export default ManageCashbackConfig;