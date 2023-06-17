import AdvertisementList from "./list/AdvertisementList";

const AdvertisementConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  routes: [
    {
      path: "/apps/advertisement/list",
      element: <AdvertisementList />,
    },
  ],
};

export default AdvertisementConfig;
