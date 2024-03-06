import MyAssetsList from "./MyAssetsList";
import MyAssetsForm from "./MyAssetsForm";
import i18n from "src/i18n";
import en from "./i18n/en"
import hi from "./i18n/hi"

i18n.addResourceBundle("en", "my-assets", en)
i18n.addResourceBundle("hi", "my-assets", hi)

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
      kyc_need: true,
      element: <MyAssetsList />,
    },
    {
      permission: '',
      path: "/apps/my-assets/form",
      kyc_need: true,
      element: <MyAssetsForm />,
    },
    {
      permission: '',
      path: "/apps/my-assets/form/:assets_id",
      kyc_need: true,
      element: <MyAssetsForm />,
    },
  ],
};

export default MyAssetsConfig;
