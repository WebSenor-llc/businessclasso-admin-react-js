import ServicesForm from "./form/ServicesForm"
import ServicesList from "./list/ServicesList"

const ServicesConfig = {
    settings: {
        layout: {
            config: {},
        },
    },
    routes: [
        {
            permission: '',
            path: '/apps/services/list',
            element: <ServicesList />
        },
        {
            permission: '',
            path: '/apps/services/form',
            element: <ServicesForm />
        },
        {
            permission: '',
            path: '/apps/services/form/:service_id',
            element: <ServicesForm />
        }
    ]
}

export default ServicesConfig