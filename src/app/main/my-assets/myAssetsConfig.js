import MyAssetsList from "./MyAssetsList";
import MyAssetsForm from "./MyAssetsForm";
import i18n from "src/i18n";
import en from "./i18n/en"
import hi from "./i18n/hi"

i18n.addResourceBundle("en", "my-assets", en)
i18n.addResourceBundle("tr", "my-assets", hi)

const MyAssetsConfig = {
  settings: {
    layout: {
      config: {},
    },
  },

  routes: [
    {
      permission: 'accounting_manage_assets',
      path: "/apps/my-assets/list",
      kyc_need: true,
      element: <MyAssetsList />,
    },
    {
      permission: 'accounting_assets_create',
      path: "/apps/my-assets/form",
      kyc_need: true,
      element: <MyAssetsForm />,
    },
    {
      permission: 'accounting_assets_settle',
      path: "/apps/my-assets/form/:assets_id",
      kyc_need: true,
      element: <MyAssetsForm />,
    },
  ],
};

export default MyAssetsConfig;
