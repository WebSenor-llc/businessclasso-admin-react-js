import { authRoles } from "src/app/auth"
import OpeningBalanceForm from "./OpeningBalanceForm"

const OpeningBalanceConfig = {
    settings: {
        layout: {
            config: {}
        }
    },
    auth: authRoles.admin,
    routes: [
        {
            permission: '',
            path: '/apps/opening-balance/form',
            element: <OpeningBalanceForm />
        }
    ]
}

export default OpeningBalanceConfig