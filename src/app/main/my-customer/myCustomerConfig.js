import MyCustomerList from "./list/MyCustomerList"

const MyCustomerConfigs = {
    settings: {
        layout: {
            config: {}
        }
    },
    routes: [
        {
            permission: '',
            path: '/apps/my-customers/list',
            element: <MyCustomerList />
        }
    ]
}

export default MyCustomerConfigs