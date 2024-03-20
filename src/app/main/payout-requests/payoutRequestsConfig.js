import PayoutRequestsList from "./list/PayoutRequestsList"
import i18next from "i18next"
import en from "./i18n/en"
import hi from "./i18n/hi"

i18next.addResourceBundle("en", "payout", en)
i18next.addResourceBundle("tr", "payout", hi)

const PayoutRequestsConfig = {
    settings: {
        config: {
            layout: {}
        }
    },
    routes: [
        {
            permission: "sidebar_payout_requests",
            path: "/apps/payout-requests/list",
            element: <PayoutRequestsList />
        }
    ]
}

export default PayoutRequestsConfig