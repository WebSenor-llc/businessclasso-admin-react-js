import MyEarningsList from "./list/MyEarningsList"

const MyEarningsConfig = {
    settings: {
        config: {
            layout: {}
        }
    },
    routes: [
        {
            path: '/apps/my-earnings/list',
            element: <MyEarningsList />
        }
    ]
}

export default MyEarningsConfig