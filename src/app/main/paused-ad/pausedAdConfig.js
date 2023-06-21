import PausedAdList from "./list/PausedAdList";

const PausedAdConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  routes: [
    {
      path: "/apps/paused-ad/list",
      element: <PausedAdList />,
    },
  ],
};

export default PausedAdConfig;
