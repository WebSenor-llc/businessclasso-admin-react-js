import HideReviewList from "./list/HideReviewList";

const HideReviewConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  routes: [
    {
      path: "/apps/hide-review/list",
      element: <HideReviewList />,
    },
  ],
};

export default HideReviewConfig;
