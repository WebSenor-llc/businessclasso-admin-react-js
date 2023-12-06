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
        }
    ]
}

export default AllTransactionConfig