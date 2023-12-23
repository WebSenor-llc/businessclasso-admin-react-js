import ServiceCategoryForm from "./form/ServiceCategoryForm"
import ServiceCategoryList from "./list/ServiceCategoryList"

const ServiceCategoryConfig = {
    settings: {
        layout: {
            config: {},
        },
    },
    routes: [
        {
            permission: '',
            path: "/apps/service-category/list",
            element: <ServiceCategoryList />,
        },
        {
            permission: '',
            path: "/apps/service-category/form",
            element: <ServiceCategoryForm />,
        },
        {
            permission: '',
            path: "/apps/service-category/form/:category_id",
            element: <ServiceCategoryForm />,
        },
    ],
}

export default ServiceCategoryConfig