import GrandChildForm from "./form/GrandChildForm";
import SubCategoryForm from "./form/SubCategoryForm";
import GrandChildList from "./list/GrandChildList";
import SubCategoryList from "./list/SubCategoryList";
import MetaSuggestionList from "./suggestion/list/MetaSuggestionList";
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
            path: '/apps/meta-category/:type/:id/list',
            element: <SubCategoryList />
        },
        {
            path: '/apps/meta-category/:type/:parent_id/form',
            element: <SubCategoryForm />
        },
        {
            path: '/apps/meta-category/:type/:parent_id/:child_id/form',
            element: <SubCategoryForm />
        },
        {
            path: '/apps/meta-category/:type/:parent_id/:child_name/:child_id/list',
            element: <GrandChildList />
        },
        {
            path: '/apps/meta-category/:type/:parent_id/:child_name/:child_id/form',
            element: <GrandChildForm />
        },
        {
            path: '/apps/meta-category/:type/:parent_id/:child_name/:child_id/form/:subchild_id',
            element: <GrandChildForm />
        },
        {
            path: '/apps/meta-category/suggestions/list',
            element: <MetaSuggestionList />
        }
    ],
};

export default MetaCategoryConfig;