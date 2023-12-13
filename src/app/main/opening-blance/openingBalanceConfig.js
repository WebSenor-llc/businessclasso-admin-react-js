import AccountingDashboard from "../accounting-dashboard/AccountingDashboard"
import OpeningBalanceForm from "./form/OpeningBalanceForm"

const OpeningBalanceConfing = {
    settings: {
        config: {
            layout: {}
        }
    },
    routes: [
        {
            permission: '',
            path: '/apps/accounts-inventory/dashboard',
            element: <AccountingDashboard />
        },
        {
            permission: '',
            path: '/apps/opening-balance/form',
            element: <OpeningBalanceForm />
        }
    ]
}

export default OpeningBalanceConfing