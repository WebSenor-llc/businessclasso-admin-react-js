import AgentList from "./list/AgentList"

const AgentConfig = {
    settings: {
        layout: {
            config: {}
        }
    },

    routes: [
        {
            path: "/apps/agent/list",
            element: <AgentList />
        }
    ]
}

export default AgentConfig