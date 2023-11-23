import AgentList from "./list/AgentList"
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
import { authRoles } from "src/app/auth";
import AgentOverview from "./agent-overview/AgentOverview";

i18next.addResourceBundle('en', 'agent', en);
i18next.addResourceBundle('tr', 'agent', tr);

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
            permission: ''
        },
        {
            path: "/apps/promoters/overview/:promter_id",
            element: <AgentOverview />,
            permission: ''
        }
    ]
}

export default AgentConfig