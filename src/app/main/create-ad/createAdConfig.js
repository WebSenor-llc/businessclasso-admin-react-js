const { default: CreateAdForm } = require("./form/CreateAdForm");

const CreateAdConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  routes: [
    {
      path: "/apps/create-ad/form",
      element: <CreateAdForm />,
    },
  ],
};

export default CreateAdConfig;
