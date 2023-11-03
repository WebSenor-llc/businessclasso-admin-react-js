import ManageCashback from "./ManageCashback";

const { default: ManageCashbackForm } = require("./form/ManageCashbackForm");
const { default: ManageCashbackList } = require("./list/ManageCashbackList");
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
i18next.addResourceBundle('en', 'manage-cashback', en);
i18next.addResourceBundle('tr', 'manage-cashback', tr);
const ManageCashbackConfig = {
    settings: {
        layout: {
            config: {},
        },
    },
    routes : [
        {
            path: "/apps/manage-cashback/list",
            element: <ManageCashbackList />,
        },
        {
            path: "/apps/manage-cashback/form",
            element: <ManageCashbackForm />,
        },
        {
            path: "/apps/update-manage-cashback/:cashback_id",
            element: <ManageCashbackForm />,
        },
        {
            path:'/apps/manage-cashback',
            element:<ManageCashback/>
        }
    ],
};

export default ManageCashbackConfig;