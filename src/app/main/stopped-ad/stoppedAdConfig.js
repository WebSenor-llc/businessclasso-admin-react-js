import StoppedAdList from "./list/StoppedAdList";

const StoppedAdConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  routes: [
    {
      path: "/apps/stopped-ad/list",
      element: <StoppedAdList />,
    },
  ],
};

export default StoppedAdConfig;
