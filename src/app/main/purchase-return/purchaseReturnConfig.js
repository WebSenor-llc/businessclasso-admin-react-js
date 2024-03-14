
import PurchaseReturnForm from "./form/PurchaseReturnForm"
import PurchaseReturnItemList from "./list/PurchaseReturnItemList"
import PurchaseReturnList from "./list/PurchaseReturnList"
import i18n from "src/i18n"
import en from "../manage-purchase/i18n/en"
import hi from "../manage-purchase/i18n/hi"

i18n.addResourceBundle("en", "purchaes", en)
i18n.addResourceBundle("tr", "purchaes", hi)

const PurchaseReturnConfig = {
    settings: {
        config: {
            layout: {}
        }
    },
    routes: [
        {
            permission: '',
            path: '/apps/purchase-return/form/:id',
            kyc_need: true,
            element: <PurchaseReturnForm />
        },
        {
            permission: '',
            path: '/apps/purchase-return-items/:id',
            kyc_need: true,
            element: <PurchaseReturnItemList />
        },
        {
            permission: '',
            path: '/apps/purchase-return/list',
            kyc_need: true,
            element: <PurchaseReturnList />
        }
    ]
}

export default PurchaseReturnConfig