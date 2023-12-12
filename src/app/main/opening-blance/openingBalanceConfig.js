import AccountsInventoryDashboard from "../dashboard/AccountsInventoryDashboard"
import OpeningBalanceForm from "./form/OpeningBalanceForm"

const kyc_status = localStorage.getItem("kyc_status")

const OpeningBalanceConfing = {
    settings: {
        config: {
            layout: {}
        }
    },
    routes: [
        {
            kyc_need: true,
            path: '/apps/accounts-inventory/dashboard',
            element: <AccountsInventoryDashboard />
        },
        {
            kyc_need: true,
            path: '/apps/opening-balance/form',
            element: <OpeningBalanceForm />
        }
    ]
}

export default OpeningBalanceConfing