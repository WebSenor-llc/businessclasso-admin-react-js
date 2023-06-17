import AdHistoryList from "./list/AdHistoryList";

const AdHistoryConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  routes: [
    {
      path: "/apps/ad-history/list",
      element: <AdHistoryList />,
    },
  ],
};

export default AdHistoryConfig;
