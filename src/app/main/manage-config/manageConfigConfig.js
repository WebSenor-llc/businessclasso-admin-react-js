import ManageConfigList from "./list/ManageConfigList"
import i18next from "i18next"
import en from "./i18n/en"
import hi from "./i18n/hi"
import { authRoles } from "src/app/auth"

i18next.addResourceBundle('en', 'manageconfig', en)
i18next.addResourceBundle('tr', 'manageconfig', hi)

const ManageConfigConfig = {
    settings: {
        layout: {
            config: {}
        }
    },
    auth: authRoles.admin,
    routes: [
        {
            path: '/apps/settings/config',
            element: <ManageConfigList />,
            permission: 'sidebar_manage_config'
        }
    ]
}

export default ManageConfigConfig