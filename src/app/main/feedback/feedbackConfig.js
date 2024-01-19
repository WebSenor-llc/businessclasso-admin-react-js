import FeedbackList from "./list/FeedbackList"

const FeedbackConfig = {
    settings: {
        config: {
            layout: {}
        }
    },
    routes: [
        {
            permission: "",
            path: '/apps/view-feedback/list',
            element: <FeedbackList />
        },
    ]
}

export default FeedbackConfig