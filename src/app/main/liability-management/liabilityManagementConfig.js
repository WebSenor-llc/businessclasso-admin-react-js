import LiabilityManagementForm from "./form/LiabilityManagementForm"
import LiabilityManagementList from "./list/LiabilityManagementList"
import i18n from "src/i18n"
import en from "./i18n/en"
import hi from "./i18n/hi"

i18n.addResourceBundle("en", "liability", en)
i18n.addResourceBundle("tr", "liability", hi)

const LiabilityManagementConfig = {
    settings: {
        layout: {
            config: {}
        }
    },
    routes: [
        {
            permission: 'accounting_liability_management',
            path: '/apps/liability-management/list',
            kyc_need: true,
            element: <LiabilityManagementList />
        },
        {
            permission: 'accounting_liability_create',
            path: '/apps/liability-management/form',
            kyc_need: true,
            element: <LiabilityManagementForm />
        }
    ]
}

export default LiabilityManagementConfig