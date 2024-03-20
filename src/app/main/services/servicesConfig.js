import ServicesForm from "./form/ServicesForm"
import ServicesList from "./list/ServicesList"
import i18n from "src/i18n"
import en from "./i18n/en"
import hi from "./i18n/hi"

i18n.addResourceBundle("en", "manage-service", en)
i18n.addResourceBundle("tr", "manage-service", hi)

const ServicesConfig = {
    settings: {
        layout: {
            config: {},
        },
    },
    routes: [
        {
            permission: 'accounting_services_read',
            path: '/apps/services/list',
            element: <ServicesList />
        },
        {
            permission: 'accounting_services_create',
            path: '/apps/services/form',
            element: <ServicesForm />
        },
        {
            permission: 'accounting_services_update',
            path: '/apps/services/form/:service_id',
            element: <ServicesForm />
        }
    ]
}

export default ServicesConfig