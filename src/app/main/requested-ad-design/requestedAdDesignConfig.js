import RequestedAdDesignForm from "./form/RequestedAdDesignForm"
import RequestedAdDesignList from "./list/RequestedAdDesignList"
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
import { authRoles } from "src/app/auth";
i18next.addResourceBundle('en', 'requested-ad-design', en);
i18next.addResourceBundle('tr', 'requested-ad-design', tr);
const RequestedAdDesignConfig = {
    settings: {
        config: {
            layout: {}
        }
    },
    auth: authRoles.admin,
    routes: [
        {
            path: '/apps/requested-ad-design/list',
            element: <RequestedAdDesignList />,
            permission: ''
        },
        {
            path: '/apps/requested-ad-design/form/:id',
            element: <RequestedAdDesignForm />,
            permission: ''
        }
    ]
}

export default RequestedAdDesignConfig