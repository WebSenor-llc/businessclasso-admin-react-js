import LiabilityManagementForm from "./form/LiabilityManagementForm"
import LiabilityManagementList from "./list/LiabilityManagementList"
import i18n from "src/i18n"
import en from "./i18n/en"
import hi from "./i18n/hi"

i18n.addResourceBundle("en", "liability", en)
i18n.addResourceBundle("hi", "liability", hi)

const LiabilityManagementConfig = {
    settings: {
        layout: {
            config: {}
        }
    },
    routes: [
        {
            permission: '',
            path: '/apps/liability-management/list',
            kyc_need: true,
            element: <LiabilityManagementList />
        },
        {
            permission: '',
            path: '/apps/liability-management/form',
            kyc_need: true,
            element: <LiabilityManagementForm />
        }
    ]
}

export default LiabilityManagementConfig