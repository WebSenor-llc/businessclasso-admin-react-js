import ServiceCategoryForm from "./form/ServiceCategoryForm"
import ServiceCategoryList from "./list/ServiceCategoryList"
import i18n from "src/i18n"
import en from "../services/i18n/en"
import hi from "../services/i18n/hi"

i18n.addResourceBundle("en", "manage-services", en)
i18n.addResourceBundle("tr", "manage-services", hi)

const ServiceCategoryConfig = {
    settings: {
        layout: {
            config: {},
        },
    },
    routes: [
        {
            permission: 'accounting_service_categories_read',
            path: "/apps/service-category/list",
            element: <ServiceCategoryList />,
        },
        {
            permission: 'accounting_services_category_create',
            path: "/apps/service-category/form",
            element: <ServiceCategoryForm />,
        },
        {
            permission: 'accounting_services_category_update',
            path: "/apps/service-category/form/:category_id",
            element: <ServiceCategoryForm />,
        },
    ],
}

export default ServiceCategoryConfig