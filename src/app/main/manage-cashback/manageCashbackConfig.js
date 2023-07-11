const { default: ManageCashbackForm } = require("./form/ManageCashbackForm");
const { default: ManageCashbackList } = require("./list/ManageCashbackList");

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
    ],
};

export default ManageCashbackConfig;