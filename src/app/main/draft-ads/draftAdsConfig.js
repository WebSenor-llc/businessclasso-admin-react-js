import DraftAdsList from "./list/DraftAdsList";

const DraftAdsConfig = {
  settings: {
    layout: {
      config: {},
    },
  },

  routes: [
    {
      path: "/apps/draft-ads/list",
      element: <DraftAdsList />,
    },
  ],
};

export default DraftAdsConfig;
