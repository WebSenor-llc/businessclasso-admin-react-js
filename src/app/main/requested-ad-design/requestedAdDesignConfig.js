import RequestedAdDesignForm from "./form/RequestedAdDesignForm"
import RequestedAdDesignList from "./list/RequestedAdDesignList"
import en from './i18n/en';
import hi from './i18n/hi';
import i18next from 'i18next';
import { authRoles } from "src/app/auth";

i18next.addResourceBundle('en', 'requested-ad-design', en);
i18next.addResourceBundle('tr', 'requested-ad-design', hi);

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
            permission: 'view_request_ad_design'
        },
        {
            path: '/apps/requested-ad-design/form/:id',
            element: <RequestedAdDesignForm />,
            permission: 'update_request_ad_design'
        }
    ]
}

export default RequestedAdDesignConfig