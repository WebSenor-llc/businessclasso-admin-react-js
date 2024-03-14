import MySupplierForm from "./MySupplierForm";
import MySupplierList from "./MySupplierList";
import i18n from "src/i18n";
import en from "./i18n/en"
import hi from "./i18n/hi"

i18n.addResourceBundle("en", "supplier", en)
i18n.addResourceBundle("tr", "supplier", hi)

const MySupplierConfig = {
  setting: {
    layout: {
      config: {},
    },
  },
  routes: [
    {
      permission: '',
      path: "/apps/my-supplier/list",
      element: <MySupplierList />,
    },
    {
      permission: '',
      path: "/apps/my-supplier/form",
      element: <MySupplierForm />,
    },
    {
      permission: '',
      path: "/apps/my-supplier/form/:supplier_id",
      element: <MySupplierForm />,
    },
  ],
};

export default MySupplierConfig;
