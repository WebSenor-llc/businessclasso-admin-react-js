import LiabilityManagementForm from "./form/LiabilityManagementForm"
import LiabilityManagementList from "./list/LiabilityManagementList"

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
            element: <LiabilityManagementList />
        },
        {
            permission: '',
            path: '/apps/liability-management/form',
            element: <LiabilityManagementForm />
        }
    ]
}

export default LiabilityManagementConfig