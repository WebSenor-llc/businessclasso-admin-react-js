import SubCategoryList from "./list/SubCategoryList";
const { default: MetaCategoryForm } = require("./form/MetaCategoryForm");
const { default: MetaCategoryList } = require("./list/MetaCategoryList");

const MetaCategoryConfig = {
    settings: {
        layout: {
            config: {},
        },
    },

    routes: [
        {
            path: '/apps/meta-category/form',
            element: <MetaCategoryForm />
        },
        {
            path: '/apps/meta-category/form/:id',
            element: <MetaCategoryForm />
        },
        {
            path: '/apps/meta-category/list',
            element: <MetaCategoryList />
        },
        {
            path: '/apps/meta-category/:type/list',
            element: <SubCategoryList />
        },
    ],
};

export default MetaCategoryConfig;