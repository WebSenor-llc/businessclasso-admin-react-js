import CreateDigitalScreenAd from "./form/CreateDigitalScreenAd";

const DigitalScreenAdConfig = {
  settings: {
    config: {
      layout: {},
    },
  },
  routes: [
    {
      permission: "",
      path: "/apps/digital-screen-ads/form",
      element: <CreateDigitalScreenAd />,
    },
    {
      permission: "",
      path: "/apps/digital-screen-ads/form/:id",
      element: <CreateDigitalScreenAd />,
    },
  ],
};

export default DigitalScreenAdConfig;
