import AgentList from "./list/AgentList"
import en from './i18n/en';
import hi from './i18n/hi';
import i18next from 'i18next';
import { authRoles } from "src/app/auth";
import AgentOverview from "./agent-overview/AgentOverview";

i18next.addResourceBundle('en', 'agent', en);
i18next.addResourceBundle('tr', 'agent', hi);

const AgentConfig = {
    settings: {
        layout: {
            config: {}
        }
    },
    auth: authRoles.admin,
    routes: [
        {
            path: "/apps/promoters/list",
            element: <AgentList />,
            permission: 'sidebar_promoters'
        },
        {
            path: "/apps/promoters/overview/:promter_id",
            element: <AgentOverview />,
            permission: 'promoter_commission_read'
        }
    ]
}

export default AgentConfig