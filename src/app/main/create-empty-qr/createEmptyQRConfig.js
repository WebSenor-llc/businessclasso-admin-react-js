import EmptyQRForm from "./form/EmptyQRForm"
import EmptyQRList from "./list/EmptyQRList"
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
import { authRoles } from "src/app/auth";
import AssignedQRList from "./list/AssignedQRList";
i18next.addResourceBundle('en', 'create-empty-qr', en);
i18next.addResourceBundle('tr', 'create-empty-qr', tr);
const CreateEmptyQRConfig = {
    settings: {
        layout: {
            config: {}
        }
    },
    auth: authRoles.admin,
    routes: [
        {
            path: '/apps/create-empty-qr/list',
            element: <EmptyQRList />,
            permission: ''
        },
        {
            path: '/apps/create-empty-qr/form',
            element: <EmptyQRForm />,
            permission: ''
        },
        {
            path: '/apps/assigned-qr/list',
            element: <AssignedQRList />,
            permission: ''
        }
    ]
}

export default CreateEmptyQRConfig