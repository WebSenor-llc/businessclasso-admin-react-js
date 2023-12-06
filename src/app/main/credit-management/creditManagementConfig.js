import CreditPurchaseList from "./credit-purchase/list/CreditPurchaseList"
import CreditSaleList from "./credit-sale/list/CreditSaleList"

const CreditManagementConfig = {
    settings: {
        layout: {
            config: {}
        }
    },
    routes: [
        {
            permission: '',
            path: '/apps/credit-management/purchase/list',
            element: <CreditPurchaseList />,
        },
        {
            permission: '',
            path: '/apps/credit-management/sale/list',
            element: <CreditSaleList />,
        }
    ]
}

export default CreditManagementConfig