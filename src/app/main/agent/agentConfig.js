import AgentList from "./list/AgentList"
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
i18next.addResourceBundle('en', 'agent', en);
i18next.addResourceBundle('tr', 'agent', tr);
const AgentConfig = {
    settings: {
        layout: {
            config: {}
        }
    },

    routes: [
        {
            path: "/apps/promoters/list",
            element: <AgentList />
        }
    ]
}

export default AgentConfig