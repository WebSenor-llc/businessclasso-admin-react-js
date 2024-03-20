import MyEarningsList from "./list/MyEarningsList"
import en from './i18n/en';
import hi from './i18n/hi';
import i18next from 'i18next';
import { authRoles } from "src/app/auth";

i18next.addResourceBundle('en', 'my-earning', en);
i18next.addResourceBundle('tr', 'my-earning', hi);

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
            permission: 'sidebar_my_earnings'
        }
    ]
}

export default MyEarningsConfig