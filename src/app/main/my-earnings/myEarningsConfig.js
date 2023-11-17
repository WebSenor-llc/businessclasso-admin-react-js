import MyEarningsList from "./list/MyEarningsList"
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
import { authRoles } from "src/app/auth";
i18next.addResourceBundle('en', 'my-earning', en);
i18next.addResourceBundle('tr', 'my-earning', tr);
const MyEarningsConfig = {
    settings: {
        config: {
            layout: {}
        }
    },
    auth: authRoles.admin,
    routes: [
        {
            path: '/apps/my-earnings/list',
            element: <MyEarningsList />,
            permission: ''
        }
    ]
}

export default MyEarningsConfig