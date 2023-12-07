import TotalSaleList from "./list/TotalSaleList"

const TotalSaleConfig = {
    settings: {
        config: {
            layout: {}
        }
    },
    routes: [
        {
            permission: '',
            path: "/apps/total-sale/list",
            element: <TotalSaleList />
        }
    ]
}

export default TotalSaleConfig