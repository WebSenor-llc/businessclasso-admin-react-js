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
      permission: 'accounting_my_supplier_read',
      path: "/apps/my-supplier/list",
      element: <MySupplierList />,
    },
    {
      permission: 'accounting_supplier_create',
      path: "/apps/my-supplier/form",
      element: <MySupplierForm />,
    },
    {
      permission: 'accounting_supplier_update',
      path: "/apps/my-supplier/form/:supplier_id",
      element: <MySupplierForm />,
    },
  ],
};

export default MySupplierConfig;
