import AllTransactionDetails from "./details/AllTransactionDetails"
import AllTransactionsList from "./list/AllTransactionsList"
import i18n from "src/i18n"
import en from "./i18n/en"
import hi from "./i18n/hi"

i18n.addResourceBundle("en", "all-transaction", en)
i18n.addResourceBundle("hi", "all-transaction", hi)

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