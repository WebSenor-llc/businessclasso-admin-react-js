import { authRoles } from "src/app/auth";
import ProductList from "./list/ProductList";
import ProductForm from "./form/ProductForm";

const ProductsConfig = {
    settings: {
        layout: {
            config: {},
        },
    },
    auth: authRoles.admin,
    routes: [
        {
            permission: '',
            path: "/apps/products/list",
            element: <ProductList />,
        },
        {
            permission: '',
            path: "/apps/product/form/:product_id",
            element: <ProductForm />,
        },
        {
            permission: '',
            path: "/apps/product/form",
            element: <ProductForm />,
        },
    ],
};

export default ProductsConfig;
