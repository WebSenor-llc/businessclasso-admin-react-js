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
            permission: '',
            path: "/apps/units/list",
            element: <UnitsList />
        },
        {
            permission: '',
            path: "/apps/units/form",
            element: <UnitsForm />
        },
        {
            permission: '',
            path: "/apps/units/form/:unit_id",
            element: <UnitsForm />
        }
    ]
}

export default UnitsConfig