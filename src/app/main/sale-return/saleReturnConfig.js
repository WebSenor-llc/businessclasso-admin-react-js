import SaleReturnForm from "./form/SaleReturnForm"
import SaleReturnItemList from "./list/SaleReturnItemList"
import SaleReturnList from "./list/SaleReturnList"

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