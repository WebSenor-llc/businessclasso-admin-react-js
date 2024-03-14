import SaleReturnForm from "./form/SaleReturnForm"
import SaleReturnItemList from "./list/SaleReturnItemList"
import SaleReturnList from "./list/SaleReturnList"
import i18n from "src/i18n"
import en from "../vendor-to-vendor-sale/i18n/en"
import hi from "../vendor-to-vendor-sale/i18n/hi"

i18n.addResourceBundle("en", "manage-sale", en)
i18n.addResourceBundle("tr", "manage-sale", hi)

const SaleReturnConfig = {
    settings: {
        config: {
            layout: {}
        }
    },
    routes: [
        {
            permission: '',
            path: '/apps/sale-return/form/:id',
            element: <SaleReturnForm />
        },
        {
            permission: '',
            path: '/apps/sale-return-items/:id',
            element: <SaleReturnItemList />
        },
        {
            permission: '',
            path: '/apps/sale-return/list',
            element: <SaleReturnList />
        }
    ]
}

export default SaleReturnConfig