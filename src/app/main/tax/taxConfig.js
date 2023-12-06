import TaxList from "./list/TaxList";
import TaxForm from "./form/TaxForm";
import { authRoles } from "src/app/auth";

const TaxConfig = {
    settings: {
        config: {
            layout: {}
        }
    },
    auth: authRoles.admin,
    routes: [
        {
            permission: "",
            path: '/apps/tax/list',
            element: <TaxList />
        },
        {
            permission: "",
            path: '/apps/tax/form',
            element: <TaxForm />
        },
        {
            permission: "",
            path: '/apps/tax/form/:id',
            element: <TaxForm />
        }
    ]
}

export default TaxConfig