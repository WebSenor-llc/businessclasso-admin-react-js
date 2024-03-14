import ViewQuickSellInvoice from "./QuickSellInvoice"
import ThermalInvoice from "./ThermalInvoice"
import ViewPurchaseInvoice from "./ViewPurchaseInvoice"
import ViewSellInvoice from "./ViewSellInvoice"
import i18n from "src/i18n"
import en from "./i18n/en"
import hi from "./i18n/hi"

i18n.addResourceBundle("en", "invoice", en)
i18n.addResourceBundle("hi", "invoice", hi)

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
            kyc_need: true,
            element: <ViewPurchaseInvoice />
        },
        {
            permission: '',
            path: '/apps/invoice/sell/:invoice_id',
            kyc_need: true,
            element: <ViewSellInvoice />
        },
        {
            permission: '',
            path: '/apps/invoice/quick-sell/:invoice_id',
            kyc_need: true,
            element: <ViewQuickSellInvoice />
        },
        {
            permission: "",
            path: "/apps/:invoice_type/print-invoice",
            kyc_need: true,
            element: <ThermalInvoice />
        },
    ]
}

export default ViewInvoiceConfig