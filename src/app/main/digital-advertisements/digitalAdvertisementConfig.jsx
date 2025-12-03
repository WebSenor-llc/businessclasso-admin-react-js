import DigitalAdvertisementList from "./list/DigitalAdvertisementList";

const DigitalAdvertisementConfig = {
  settings: {
    config: {
      layout: {},
    },
  },
  routes: [
    {
      permission: "",
      path: "/apps/digital-advertisement/list",
      element: <DigitalAdvertisementList />,
    },
  ],
};

export default DigitalAdvertisementConfig;
