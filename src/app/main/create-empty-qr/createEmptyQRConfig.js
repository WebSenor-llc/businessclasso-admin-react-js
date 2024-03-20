import EmptyQRForm from "./form/EmptyQRForm"
import EmptyQRList from "./list/EmptyQRList"
import en from './i18n/en';
import hi from './i18n/hi';
import i18next from 'i18next';
import { authRoles } from "src/app/auth";
import AssignedQRList from "./list/AssignedQRList";

i18next.addResourceBundle('en', 'empty-qr', en);
i18next.addResourceBundle('tr', 'empty-qr', hi);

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
            permission: 'sidebar_empty_qr'
        },
        {
            path: '/apps/create-empty-qr/form',
            element: <EmptyQRForm />,
            permission: 'create_empty_qr'
        },
        {
            path: '/apps/assigned-qr/list',
            element: <AssignedQRList />,
            permission: 'sidebar_assigned_qr'
        }
    ]
}

export default CreateEmptyQRConfig