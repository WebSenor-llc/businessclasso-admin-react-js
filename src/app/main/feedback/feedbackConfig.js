import FeedbackList from "./list/FeedbackList"
import i18n from "src/i18n"
import en from "./i18n/en"
import hi from "./i18n/hi"

i18n.addResourceBundle("en", "feedback", en)
i18n.addResourceBundle("tr", "feedback", hi)

const FeedbackConfig = {
    settings: {
        config: {
            layout: {}
        }
    },
    routes: [
        {
            permission: "sidebar_feedback",
            path: '/apps/view-feedback/list',
            element: <FeedbackList />
        },
    ]
}

export default FeedbackConfig