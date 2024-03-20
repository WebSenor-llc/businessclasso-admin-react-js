import UnitsList from "./list/UnitsList"
import UnitsForm from "./form/UnitsForm"
import { authRoles } from "src/app/auth"

const UnitsConfig = {
    settings: {
        layout: {
            config: {}
        }
    },
    auth: authRoles.admin,
    routes: [
        {
            permission: 'accounting_units_read',
            path: "/apps/units/list",
            element: <UnitsList />
        },
        {
            permission: 'accounting_units_create',
            path: "/apps/units/form",
            element: <UnitsForm />
        },
        {
            permission: 'accounting_units_update',
            path: "/apps/units/form/:unit_id",
            element: <UnitsForm />
        }
    ]
}

export default UnitsConfig