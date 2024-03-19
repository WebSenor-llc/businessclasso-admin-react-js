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
            permission: "accounting_tax_read",
            path: '/apps/tax/list',
            element: <TaxList />
        },
        {
            permission: "accounting_tax_create",
            path: '/apps/tax/form',
            element: <TaxForm />
        },
        {
            permission: "accounting_tax_update",
            path: '/apps/tax/form/:id',
            element: <TaxForm />
        }
    ]
}

export default TaxConfig