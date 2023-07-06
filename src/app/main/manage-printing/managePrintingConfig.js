import ManagePrintingForm from "./form/ManagePrintingForm";
import ManagePrintingList from "./list/ManagePrintingList";

const ManagePrintingConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  routes: [
    {
      path: "/apps/manage-printing/list",
      element: <ManagePrintingList />,
    },
    {
      path: "/apps/manage-printing/form",
      element: <ManagePrintingForm />,
    },
    {
      path: "/apps/update-manage-printing/:printing_id",
      element: <ManagePrintingForm />,
    },
  ],
};

export default ManagePrintingConfig;
