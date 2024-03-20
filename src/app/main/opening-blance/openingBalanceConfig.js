import AccountingDashboard from "../accounting-dashboard/AccountingDashboard"
import OpeningBalanceForm from "./form/OpeningBalanceForm"
import i18n from "src/i18n"
import en from "./i18n/en"
import hi from "./i18n/hi"

i18n.addResourceBundle("en", "opening-balance", en)
i18n.addResourceBundle("tr", "opening-balance", hi)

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
            permission: 'accounting_opening_balance',
            path: '/apps/opening-balance/form',
            element: <OpeningBalanceForm />
        }
    ]
}

export default OpeningBalanceConfing