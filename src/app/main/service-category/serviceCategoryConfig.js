import ServiceCategoryForm from "./form/ServiceCategoryForm"
import ServiceCategoryList from "./list/ServiceCategoryList"
import i18n from "src/i18n"
import en from "../services/i18n/en"
import hi from "../services/i18n/hi"

i18n.addResourceBundle("en", "manage-services", en)
i18n.addResourceBundle("hi", "manage-services", hi)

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