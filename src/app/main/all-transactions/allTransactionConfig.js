import AllTransactionDetails from "./details/AllTransactionDetails"
import AllTransactionsList from "./list/AllTransactionsList"

const AllTransactionConfig = {
    settings: {
        config: {
            layout: {}
        }
    },
    routes: [
        {
            permission: '',
            path: '/apps/all-transactions/list',
            element: <AllTransactionsList />
        },
        {
            permission: '',
            path: '/apps/all-transactions/list/:key_type',
            element: <AllTransactionsList />
        },
        {
            permission: '',
            path: '/apps/all-transactions/details/:transaction_id/:transaction_type',
            element: <AllTransactionDetails />
        }
    ]
}

export default AllTransactionConfig