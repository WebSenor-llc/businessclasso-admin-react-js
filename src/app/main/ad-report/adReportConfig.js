import AdReport from "./report/AdReport"
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
import { authRoles } from "src/app/auth";
i18next.addResourceBundle('en', 'ad-report', en);
i18next.addResourceBundle('tr', 'ad-report', tr);
const AdReportConfig = {
    settings: {
        config: {
            layout: {}
        }
    },
    auth: authRoles.admin,
    routes: [
        {
            path: '/apps/advertisement/report/:id',
            element: <AdReport />,
            permission: ''
        }
    ]
}

export default AdReportConfig