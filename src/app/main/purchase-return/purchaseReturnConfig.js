
import PurchaseReturnForm from "./form/PurchaseReturnForm"
import PurchaseReturnItemList from "./list/PurchaseReturnItemList"
import PurchaseReturnList from "./list/PurchaseReturnList"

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
            element: <PurchaseReturnForm />
        },
        {
            permission: '',
            path: '/apps/purchase-return-items/:id',
            element: <PurchaseReturnItemList />
        },
        {
            permission: '',
            path: '/apps/purchase-return/list',
            element: <PurchaseReturnList />
        }
    ]
}

export default PurchaseReturnConfig