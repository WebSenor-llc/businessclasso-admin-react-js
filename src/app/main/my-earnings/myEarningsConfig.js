import MyEarningsList from "./list/MyEarningsList"
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
i18next.addResourceBundle('en', 'my-earning', en);
i18next.addResourceBundle('tr', 'my-earning', tr);
const MyEarningsConfig = {
    settings: {
        config: {
            layout: {}
        }
    },
    routes: [
        {
            path: '/apps/my-earnings/list',
            element: <MyEarningsList />
        }
    ]
}

export default MyEarningsConfig