import { authRoles } from "src/app/auth";
import ProductList from "./list/ProductList";
import ProductForm from "./form/ProductForm";
import TrendingProductsList from "./list/TrendingProductsList";
import OutOfStockProductList from "./list/OutOfStockProductList";
import ViewProductsPurchase from "./list/ViewProductsPurchase";
import i18n from "src/i18n";
import en from "./i18n/en"
import hi from "./i18n/hi"

i18n.addResourceBundle("en", "manage-products", en)
i18n.addResourceBundle("tr", "manage-products", hi)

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
        {
            permission: '',
            path: "/apps/trending-products/list",
            element: <TrendingProductsList />
        },
        {
            permission: '',
            path: '/apps/out-of-stock-products/list',
            element: <OutOfStockProductList />
        },
        {
            permission: '',
            path: '/apps/product/details/:product_id',
            element: <ViewProductsPurchase />
        }
    ],
};

export default ProductsConfig;
