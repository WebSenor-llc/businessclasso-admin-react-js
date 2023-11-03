import EmptyQRForm from "./form/EmptyQRForm"
import EmptyQRList from "./list/EmptyQRList"
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
i18next.addResourceBundle('en', 'create-empty-qr', en);
i18next.addResourceBundle('tr', 'create-empty-qr', tr);
const CreateEmptyQRConfig = {
    settings: {
        layout: {
            config: {}
        }
    },
    routes: [
        {
            path: '/apps/create-empty-qr/list',
            element: <EmptyQRList />
        },
        {
            path: '/apps/create-empty-qr/form',
            element: <EmptyQRForm />
        },
    ]
}

export default CreateEmptyQRConfig