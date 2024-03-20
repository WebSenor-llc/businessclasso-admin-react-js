
import en from './i18n/en';
import hi from './i18n/hi';
import i18next from 'i18next';
import { authRoles } from 'src/app/auth';
import PollsReportList from './list/PollsReportList';
import PollDetailsList from './list/PollDetailsList';

i18next.addResourceBundle('en', 'polls-report', en);
i18next.addResourceBundle('tr', 'polls-report', hi)

const pollsReportConfig = {
    settings: {
        layout: {
            config: {},
        },
    },
    auth: authRoles.admin,
    routes: [
        {
            permission: 'view_poll_reports',
            path: "/apps/polls-report/list",
            element: <PollsReportList />
        },
        {
            permission: 'view_poll_reports',
            path: '/apps/polls-report/detials/:poll_id',
            element: <PollDetailsList />
        }
    ],
};

export default pollsReportConfig