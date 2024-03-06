import CapitalForm from "./form/CapitalForm"
import CapitalList from "./list/CapitalList"
import i18n from "src/i18n"
import en from "./i18n/en"
import hi from "./i18n/hi"

i18n.addResourceBundle("en", "capital", en)
i18n.addResourceBundle("hi", "capital", hi)

const CapitalManagementConfig = {
    settings: {
        config: {
            layout: {}
        }
    },
    routes: [
        {
            permission: '',
            path: '/apps/capital-management/list',
            kyc_need: true,
            element: <CapitalList />
        },
        {
            permission: '',
            path: '/apps/capital-management/form',
            kyc_need: true,
            element: <CapitalForm />
        },
    ]
}

export default CapitalManagementConfig