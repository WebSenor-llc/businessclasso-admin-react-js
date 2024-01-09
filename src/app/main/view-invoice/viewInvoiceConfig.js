import ViewQuickSellInvoice from "./QuickSellInvoice"
import ViewPurchaseInvoice from "./ViewPurchaseInvoice"
import ViewSellInvoice from "./ViewSellInvoice"

const ViewInvoiceConfig = {
    settings: {
        config: {
            layout: {}
        }
    },
    routes: [
        {
            permission: '',
            path: '/apps/invoice/purchase/:invoice_id',
            element: <ViewPurchaseInvoice />
        },
        {
            permission: '',
            path: '/apps/invoice/sell/:invoice_id',
            element: <ViewSellInvoice />
        },
        {
            permission: '',
            path: '/apps/invoice/quick-sell/:invoice_id',
            element: <ViewQuickSellInvoice />
        },
    ]
}

export default ViewInvoiceConfig