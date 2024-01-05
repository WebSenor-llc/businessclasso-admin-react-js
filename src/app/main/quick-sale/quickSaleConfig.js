import QuickSaleList from "./list/QuickSaleList"
import NewQuickSaleForm from "./new-quick-sale-form/NewQuickSaleForm"

const kyc_status = localStorage.getItem("kyc_status")

const QuickSaleConfig = {
    settings: {
        layout: {
            config: {}
        }
    },

    routes: [
        {
            permission: '',
            path: '/apps/quick-sale/list',
            element: <QuickSaleList />
        },
        {
            permission: '',
            path: '/apps/quick-sale/form',
            element: <NewQuickSaleForm />
        }
    ]
}

export default QuickSaleConfig