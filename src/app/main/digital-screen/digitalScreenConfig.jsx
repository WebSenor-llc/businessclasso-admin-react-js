import i18next from "i18next";
import en from "./i18n/en";
import DigitalScreenList from "./list/DigitalScreenList";
import RecordedDuration from "./list/RecordedDuration";
import DigitalScreenDetails from "./DigitalScreenDetails";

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
    {
      permission: "",
      path: "/apps/recorded-duration/:id",
      element: <RecordedDuration />,
    },
    {
      permission: "",
      path: "/apps/digital-screen/:id",
      element: <DigitalScreenDetails />,
    },
  ],
};

export default DigitalScreenConfig;
