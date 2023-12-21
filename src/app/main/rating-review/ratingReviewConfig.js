const { authRoles } = require("src/app/auth");
const { default: RatingReviewList } = require("./list/RatingReviewList");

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