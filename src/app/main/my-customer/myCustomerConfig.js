import MyCustomerList from "./list/MyCustomerList"
import i18n from "src/i18n"
import en from "./i18n/en"
import hi from "./i18n/hi"

i18n.addResourceBundle("en", "my-customers", en)
i18n.addResourceBundle("tr", "my-customers", hi)

const MyCustomerConfigs = {
    settings: {
        layout: {
            config: {}
        }
    },
    routes: [
        {
            permission: 'accounting_my_customers_read',
            path: '/apps/my-customers/list',
            element: <MyCustomerList />
        }
    ]
}

export default MyCustomerConfigs