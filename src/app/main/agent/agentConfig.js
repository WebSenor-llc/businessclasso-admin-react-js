import AgentList from "./list/AgentList"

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