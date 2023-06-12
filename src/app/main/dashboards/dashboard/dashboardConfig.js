import { lazy } from "react";

const DashboardApp = lazy(() => import("./data/Dashboard"));

const DashboardConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  routes: [
    {
      path: "/",
      element: <DashboardApp />,
    },
  ],
};

export default DashboardConfig;
