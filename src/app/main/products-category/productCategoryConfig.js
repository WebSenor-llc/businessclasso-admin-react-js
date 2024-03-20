import { authRoles } from "src/app/auth"
import ProductCategoryList from "./list/ProductCategoryList"
import ProductCategoryForm from "./form/ProductCategoryForm"
import i18n from "src/i18n";
import en from "../products/i18n/en"
import hi from "../products/i18n/hi"

i18n.addResourceBundle("en", "manage-products", en)
i18n.addResourceBundle("tr", "manage-products", hi)

const ProductCategoryConfig = {
    settings: {
        layout: {
            config: {}
        }
    },
    auth: authRoles.admin,
    routes: [
        {
            path: "/apps/product-category/list",
            element: <ProductCategoryList />,
            permission: 'accounting_product_categories_read'
        },
        {
            permission: 'accounting_product_category_create',
            path: "/apps/product-category/form",
            element: <ProductCategoryForm />,
        },
        {
            permission: 'accounting_product_category_update',
            path: "/apps/product-category/form/:category_id",
            element: <ProductCategoryForm />,
        },
    ]
}

export default ProductCategoryConfig