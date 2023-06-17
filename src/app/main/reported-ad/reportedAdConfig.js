import ReportedAdList from "./list/ReportedAdList";

const ReportedAdConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  routes: [
    {
      path: "/apps/reported-ad/list",
      element: <ReportedAdList />,
    },
  ],
};

export default ReportedAdConfig;
