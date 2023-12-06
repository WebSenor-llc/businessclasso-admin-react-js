import MyAssetsList from "./MyAssetsList";
import MyAssetsForm from "./MyAssetsForm";

const MyAssetsConfig = {
  settings: {
    layout: {
      config: {},
    },
  },

  routes: [
    {
      permission: '',
      path: "/apps/my-assets/list",
      element: <MyAssetsList />,
    },
    {
      permission: '',
      path: "/apps/my-assets/form",
      element: <MyAssetsForm />,
    },
    {
      permission: '',
      path: "/apps/my-assets/form/:assets_id",
      element: <MyAssetsForm />,
    },
  ],
};

export default MyAssetsConfig;
