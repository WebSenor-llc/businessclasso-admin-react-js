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
            path: "/apps/meta-category/list",
            element: <MetaCategoryList />,
        },
        {
            path: "/apps/meta-category/interests-list",
            element: <MetaCategoryList />,
        },
        {
            path: "/apps/meta-category/occupation-list",
            element: <MetaCategoryList />,
        },
        {
            path: "/apps/meta-category/gender-list",
            element: <MetaCategoryList />,
        },
        {
            path: "/apps/meta-category/income-list",
            element: <MetaCategoryList />,
        },
        {
            path: "/apps/meta-category/religion-list",
            element: <MetaCategoryList />,
        },
        {
            path: "/apps/meta-category/qualification-list",
            element: <MetaCategoryList />,
        },
        {
            path: "/apps/meta-category/business-nature-list",
            element: <MetaCategoryList />,
        },
        {
            path: "/apps/meta-category/ownership-list",
            element: <MetaCategoryList />,
        },
        {
            path: "/apps/meta-category/business-list",
            element: <MetaCategoryList />,
        },
        {
            path: '/apps/meta-category/:type/:id',
            element: <SubCategoryList />
        },
        {
            path: "/apps/meta-category/form/:type",
            element: <MetaCategoryForm />,
        },
        {
            path: "/apps/update-meta-category/:type/:category_id",
            element: <MetaCategoryForm />,
        },
    ],
};

export default MetaCategoryConfig;