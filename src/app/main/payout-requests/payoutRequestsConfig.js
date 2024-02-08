import PayoutRequestsList from "./list/PayoutRequestsList"

const PayoutRequestsConfig = {
    settings: {
        config: {
            layout: {}
        }
    },
    routes: [
        {
            permission: "",
            path: "/apps/payout-requests/list",
            element: <PayoutRequestsList />
        }
    ]
}

export default PayoutRequestsConfig