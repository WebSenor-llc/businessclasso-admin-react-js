import TotalSaleList from "./list/TotalSaleList"

const TotalSaleConfig = {
    settings: {
        config: {
            layout: {}
        }
    },
    routes: [
        {
            permission: 'accounting_accounting_sell_read',
            path: "/apps/total-sale/list",
            element: <TotalSaleList />
        }
    ]
}

export default TotalSaleConfig