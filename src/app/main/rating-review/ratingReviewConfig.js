const { authRoles } = require("src/app/auth");
const { default: RatingReviewList } = require("./list/RatingReviewList");
import i18n from "src/i18n";
import en from "./i18n/en"
import hi from "./i18n/tr"

i18n.addResourceBundle("en", "report-review", en)
i18n.addResourceBundle("tr", "report-review", hi)

const ratingReviewConfig = {
    settings: {
        layout: {
            config: {},
        },
    },
    auth: authRoles.admin,
    routes: [
        {
            permission: '',
            path: "/apps/rating-review/list",
            element: <RatingReviewList />
        },
    ],
};

export default ratingReviewConfig