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
            path: '/apps/invoice/purchase/:invoice_id',
            kyc_need: true,
            element: <ViewPurchaseInvoice />
        },
        {
            path: '/apps/invoice/sell/:invoice_id',
            kyc_need: true,
            element: <ViewSellInvoice />
        },
        {
            path: '/apps/invoice/quick-sell/:invoice_id',
            kyc_need: true,
            element: <ViewQuickSellInvoice />
        },
    ]
}

export default ViewInvoiceConfig