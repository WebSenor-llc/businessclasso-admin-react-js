const { default: StopPauseAdList } = require("./list/StopPauseAdList");

const StopPauseAdConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  routes: [
    {
      path: "/apps/stop-pause-ad/list",
      element: <StopPauseAdList />,
    },
  ],
};

export default StopPauseAdConfig;
