import ManageConfigList from "./list/ManageConfigList"
import i18next from "i18next"
import en from "./i18n/en"
import tr from "./i18n/tr"

i18next.addResourceBundle('en', 'manageconfig', en)
i18next.addResourceBundle('tr', 'manageconfig', tr)

const ManageConfigConfig = {
    settings: {
        layout: {
            config: {}
        }
    },
    routes: [
        {
            path: '/apps/settings/config',
            element: <ManageConfigList />
        }
    ]
}

export default ManageConfigConfig