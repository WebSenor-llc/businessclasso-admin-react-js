import SubCategoryForm from "./form/SubCategoryForm";
import SubCategoryList from "./list/SubCategoryList";
import OccupationChildList from "./list/OccupationChildList"
import OccupationChildForm from "./form/OccupationChildForm";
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
            path: '/apps/meta-category/:type/:subchild/:id/:occ_id/list',
            element: <OccupationChildList />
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
            path: '/apps/meta-category/:type/:subchild/:id/:occ_id/form',
            element: <OccupationChildForm />
        },
        {
            path: '/apps/meta-category/:type/:subchild/:id/:occ_id/:subchild_id/form',
            element: <OccupationChildForm />
        },
        {
            path: '/apps/meta-category/suggestions/list',
            element: <MetaSuggestionList />
        }
    ],
};

export default MetaCategoryConfig;