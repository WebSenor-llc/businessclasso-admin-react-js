import MySupplierForm from "./MySupplierForm";
import MySupplierList from "./MySupplierList";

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
