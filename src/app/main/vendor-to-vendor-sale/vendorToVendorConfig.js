import AccountingSell from "./accounting-sell/AccountingSell";
import i18n from "src/i18n";
import en from "./i18n/en"
import hi from "./i18n/hi"

i18n.addResourceBundle("en", "manage-sale", en)
i18n.addResourceBundle("tr", "manage-sale", hi)

const VendorToVendorSaleConfig = {
    settings: {
        config: {
            layout: {}
        }
    },
    routes: [
        {
            permission: 'accounting_accounting_sell_create',
            path: '/apps/vendor-to-vendor-sale/form',
            kyc_need: true,
            element: <AccountingSell />
        },
        {
            permission: 'accounting_accounting_sell_create',
            path: '/apps/vendor-to-vendor-sale/form/:requested_sell_id',
            kyc_need: true,
            element: <AccountingSell />
        }
    ]
}

export default VendorToVendorSaleConfig
