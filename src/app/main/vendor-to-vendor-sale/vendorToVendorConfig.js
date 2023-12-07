import AccountingSell from "./accounting-sell/AccountingSell";

const VendorToVendorSaleConfig = {
    settings: {
        config: {
            layout: {}
        }
    },
    routes: [
        {
            permission: '',
            path: '/apps/vendor-to-vendor-sale/form',
            element: <AccountingSell />
        },
        {
            permission: '',
            path: '/apps/vendor-to-vendor-sale/form/:requested_sell_id',
            element: <AccountingSell />
        }
    ]
}

export default VendorToVendorSaleConfig
