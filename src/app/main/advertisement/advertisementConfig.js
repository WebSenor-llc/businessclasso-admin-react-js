import AdvertisementForm from "./form/AdvertisementForm";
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
    {
      path: "/apps/advertisement/form",
      element: <AdvertisementForm />,
    },
    {
      path: "/apps/update-advertisement/:advertisement_id",
      element: <AdvertisementForm />,
    },
  ],
};

export default AdvertisementConfig;
