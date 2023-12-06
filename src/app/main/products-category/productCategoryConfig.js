import { authRoles } from "src/app/auth"
import ProductCategoryList from "./list/ProductCategoryList"
import ProductCategoryForm from "./form/ProductCategoryForm"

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
            permission: ''
        },
        {
            permission: '',
            path: "/apps/product-category/form",
            element: <ProductCategoryForm />,
        },
        {
            permission: '',
            path: "/apps/product-category/form/:category_id",
            element: <ProductCategoryForm />,
        },
    ]
}

export default ProductCategoryConfig