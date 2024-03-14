import GrandChildForm from "./form/GrandChildForm";
import SubCategoryForm from "./form/SubCategoryForm";
import GrandChildList from "./list/GrandChildList";
import SubCategoryList from "./list/SubCategoryList";
import MetaSuggestionList from "./suggestion/list/MetaSuggestionList";
const { default: MetaCategoryForm } = require("./form/MetaCategoryForm");
const { default: MetaCategoryList } = require("./list/MetaCategoryList");
import en from './i18n/en';
import hi from './i18n/hi';
import i18next from 'i18next';
import { authRoles } from "src/app/auth";

i18next.addResourceBundle('en', 'meta-category', en);
i18next.addResourceBundle('tr', 'meta-category', hi);

const MetaCategoryConfig = {
    settings: {
        layout: {
            config: {},
        },
    },
    auth: authRoles.admin,
    routes: [
        {
            path: '/apps/meta-category/form',
            element: <MetaCategoryForm />,
            permission: ''
        },
        {
            path: '/apps/meta-category/form/:id',
            element: <MetaCategoryForm />,
            permission: ''
        },
        {
            path: '/apps/meta-category/list',
            element: <MetaCategoryList />,
            permission: ''
        },
        {
            path: '/apps/meta-category/:type/:id/list',
            element: <SubCategoryList />,
            permission: ''
        },
        {
            path: '/apps/meta-category/:type/:parent_id/form',
            element: <SubCategoryForm />,
            permission: ''
        },
        {
            path: '/apps/meta-category/:type/:parent_id/:child_id/form',
            element: <SubCategoryForm />,
            permission: ''
        },
        {
            path: '/apps/meta-category/:type/:parent_id/:child_name/:child_id/list',
            element: <GrandChildList />,
            permission: ''
        },
        {
            path: '/apps/meta-category/:type/:parent_id/:child_name/:child_id/form',
            element: <GrandChildForm />,
            permission: ''
        },
        {
            path: '/apps/meta-category/:type/:parent_id/:child_name/:child_id/form/:subchild_id',
            element: <GrandChildForm />,
            permission: ''
        },
        {
            path: '/apps/meta-category/suggestions/list',
            element: <MetaSuggestionList />,
            permission: ''
        }
    ],
};

export default MetaCategoryConfig;