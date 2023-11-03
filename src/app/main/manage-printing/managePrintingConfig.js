import PrintingCategoryForm from "./category/form/PrintingCategoryForm"
import PrintingCategoryList from "./category/list/PrintingCategoryList"
import PrintingFeatureForm from "./feature/form/PrintingFeatureForm"
import PrintingFeatureList from "./feature/list/PrintingFeatureList"
import MaterialQualityForm from "./material-quality/form/MaterialQualityForm"
import MaterialQualityList from "./material-quality/list/MaterialQualityList"
import PrintingPriceForm from "./price/form/PrintingPriceForm"
import PrintingPriceList from "./price/list/PrintingPriceList"
import ProductQualityForm from "./product-quality/form/ProductQualityForm"
import ProductQualityList from "./product-quality/list/ProductQualityList"
import PrintingRequestForm from "./requests/form/PrintingRequestForm"
import PrintingRequestList from "./requests/list/PrintingRequestList"
import PrintingSizeForm from "./size/form/PrintingSizeForm"
import PrintingSizeList from "./size/list/PrintingSizeList"
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
i18next.addResourceBundle('en', 'manage-printing', en);
i18next.addResourceBundle('tr', 'manage-printing', tr);
const ManagePrintingConfig = {
    settings: {
        layout: {
            config: {}
        }
    },
    routes: [
        {
            path: '/apps/manage-printing/category/list',
            element: <PrintingCategoryList />
        },
        {
            path: '/apps/manage-printing/category/form',
            element: <PrintingCategoryForm />
        },
        {
            path: '/apps/manage-printing/category/form/:category_id',
            element: <PrintingCategoryForm />
        },
        {
            path: '/apps/manage-printing/:category_id/size/list',
            element: <PrintingSizeList />
        },
        {
            path: '/apps/manage-printing/:category_id/size/form',
            element: <PrintingSizeForm />
        },
        {
            path: '/apps/manage-printing/:category_id/size/form/:size_id',
            element: <PrintingSizeForm />
        },
        {
            path: '/apps/manage-printing/:category_id/feature/list',
            element: <PrintingFeatureList />
        },
        {
            path: '/apps/manage-printing/:category_id/feature/form',
            element: <PrintingFeatureForm />
        },
        {
            path: '/apps/manage-printing/:category_id/feature/form/:feature_id',
            element: <PrintingFeatureForm />
        },
        {
            path: '/apps/manage-printing/:category_id/product-quality/list',
            element: <ProductQualityList />
        },
        {
            path: '/apps/manage-printing/:category_id/product-quality/form',
            element: <ProductQualityForm />
        },
        {
            path: '/apps/manage-printing/:category_id/product-quality/form/:product_id',
            element: <ProductQualityForm />
        },
        {
            path: '/apps/manage-printing/:category_id/:product_id/material-quality/list',
            element: <MaterialQualityList />
        },
        {
            path: '/apps/manage-printing/:category_id/:product_id/material-quality/form',
            element: <MaterialQualityForm />
        },
        {
            path: '/apps/manage-printing/:category_id/:product_id/material-quality/form/:material_id',
            element: <MaterialQualityForm />
        },
        {
            path: '/apps/manage-printing/:category_id/price/list',
            element: <PrintingPriceList />
        },
        {
            path: '/apps/manage-printing/:category_id/price/form',
            element: <PrintingPriceForm />
        },
        {
            path: '/apps/manage-printing/requests/list',
            element: <PrintingRequestList />
        },
        {
            path: '/apps/manage-printing/requests/form/:request_id',
            element: <PrintingRequestForm />
        }
    ]
}

export default ManagePrintingConfig