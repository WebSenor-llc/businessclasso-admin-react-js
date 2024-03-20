import QuickSaleList from "./list/QuickSaleList"
import NewQuickSaleForm from "./new-quick-sale-form/NewQuickSaleForm"
import i18n from "src/i18n"
import en from "../vendor-to-vendor-sale/i18n/en"
import hi from "../vendor-to-vendor-sale/i18n/hi"

i18n.addResourceBundle("en", "manage-sale", en)
i18n.addResourceBundle("tr", "manage-sale", hi)

const QuickSaleConfig = {
    settings: {
        config: {
            layout: {}
        }
    },

    routes: [
        {
            permission: 'accounting_quick_sell_read',
            path: '/apps/quick-sale/list',
            kyc_need: true,
            element: <QuickSaleList />
        },
        {
            permission: 'accounting_quick_sell_create',
            path: '/apps/quick-sale/form',
            kyc_need: true,
            element: <NewQuickSaleForm />
        }
    ]
}

export default QuickSaleConfig