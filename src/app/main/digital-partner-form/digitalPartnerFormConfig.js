import DigitalPartnerForm from "./DigitalPartnerForm";
import DigitalPartnerFormList from "./DigitalPartnerFormList";

const DigitalPartnerFormConfig = {
  settings: {
    config: {
      layout: {},
    },
  },
  routes: [
    {
      permission: "",
      path: "/apps/digital-partner-form/list",
      element: <DigitalPartnerFormList />,
    },
    {
      permission: "",
      path: "/apps/digital-partner-form/form",
      element: <DigitalPartnerForm />,
    },
    {
      permission: "",
      path: "/apps/digital-partner-form/list/:formId",
      element: <DigitalPartnerForm />,
    },
  ],
};

export default DigitalPartnerFormConfig;
