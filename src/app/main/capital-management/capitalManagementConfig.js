import CapitalForm from "./form/CapitalForm";
import CapitalList from "./list/CapitalList";

const CapitalManagementConfig = {
    settings: {
        config: {
            layout: {}
        }
    },
    routes: [
        {
            permission: "",
            path: '/apps/capital-management/list',
            element: <CapitalList />
        },
        {
            permission: "",
            path: '/apps/capital-management/form',
            element: <CapitalForm />
        },
    ]
}

export default CapitalManagementConfig