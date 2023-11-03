import AdReport from "./report/AdReport"
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
i18next.addResourceBundle('en', 'ad-report', en);
i18next.addResourceBundle('tr', 'ad-report', tr);
const AdReportConfig = {
    settings: {
        config: {
            layout: {}
        }
    },

    routes: [
        {
            path: '/apps/advertisement/report/:id',
            element: <AdReport />
        }
    ]
}

export default AdReportConfig