import RequestedAdDesignForm from "./form/RequestedAdDesignForm"
import RequestedAdDesignList from "./list/RequestedAdDesignList"
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
i18next.addResourceBundle('en', 'requested-ad-design', en);
i18next.addResourceBundle('tr', 'requested-ad-design', tr);
const RequestedAdDesignConfig = {
    settings: {
        config: {
            layout: {}
        }
    },
    routes: [
        {
            path: '/apps/requested-ad-design/list',
            element: <RequestedAdDesignList />
        },
        {
            path: '/apps/requested-ad-design/form/:id',
            element: <RequestedAdDesignForm />
        }
    ]
}

export default RequestedAdDesignConfig