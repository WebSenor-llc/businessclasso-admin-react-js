import QuickSaleList from "./list/QuickSaleList"
import NewQuickSaleForm from "./new-quick-sale-form/NewQuickSaleForm"

const QuickSaleConfig = {
    settings: {
        config: {
            layout: {}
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