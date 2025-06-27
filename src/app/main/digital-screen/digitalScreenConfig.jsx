import i18next from "i18next";
import en from "./i18n/en";
import DigitalScreenList from "./list/DigitalScreenList";

i18next.addResourceBundle("en", "digital-screen", en);

const DigitalScreenConfig = {
  settings: {
    config: {
      layout: {},
    },
  },
  routes: [
    {
      permission: "",
      path: "/apps/digital-screen/list",
      element: <DigitalScreenList />,
    },
  ],
};

export default DigitalScreenConfig;
