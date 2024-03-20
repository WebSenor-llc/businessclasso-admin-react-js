import CreditPurchaseList from "./credit-purchase/list/CreditPurchaseList"
import CreditSaleList from "./credit-sale/list/CreditSaleList"
import i18n from "src/i18n"
import en from "./i18n/en"
import hi from "./i18n/hi"

i18n.addResourceBundle("en", "credit-management", en)
i18n.addResourceBundle("tr", "credit-management", hi)

const CreditManagementConfig = {
    settings: {
        layout: {
            config: {}
        }
    },
    routes: [
        {
            permission: 'accounting_purchase_credit_read',
            path: '/apps/credit-management/purchase/list',
            kyc_need: true,
            element: <CreditPurchaseList />,
        },
        {
            permission: 'accounting_sell_credit_read',
            path: '/apps/credit-management/sale/list',
            kyc_need: true,
            element: <CreditSaleList />,
        }
    ]
}

export default CreditManagementConfig