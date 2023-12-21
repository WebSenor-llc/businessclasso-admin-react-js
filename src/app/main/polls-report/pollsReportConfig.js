
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
import { authRoles } from 'src/app/auth';
import PollsReportList from './list/PollsReportList';
i18next.addResourceBundle('en', 'polls-report', en);
i18next.addResourceBundle('tr', 'polls-report', tr)
const pollsReportConfig = {
    settings: {
        layout: {
            config: {},
        },
    },
    auth: authRoles.admin,
    routes: [
        {
            permission: '',
            path: "/apps/polls-report/list",
            element: <PollsReportList />
        },
    ],
};

export default pollsReportConfig