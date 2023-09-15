import * as yup from "yup";

export const CreateAdForVendorSchema = yup.object().shape({
  active_step: 0,
  vendor_id: yup.object().shape({
    id: yup.string().required("Vendor is required."),
    label: yup.string().required("Vendor is required."),
  }),
  store_id: yup.object().shape({
    id: yup.string().required("Store is required."),
    label: yup.string().required("Store is required."),
  }),
  ad_type: yup.object().shape({
    id: yup.string().required("Ad Type is required."),
    label: yup.string().required("Ad Type is required."),
  }),
  commission: yup.number().min(1, "Commission is required."),
  admin_fee: yup
    .mixed()
    .test(
      'non-negative',
      'Admin fee should be a non-negative number.',
      (value) => value === null || value === '' || value >= 0
    ),
  campaign_name: yup.string().required("Capmaign name is required."),
  banners: yup
    .array()
    .min(1, "Banner is required.")
    .max(3, "Banners should not greater than 3."),
  // total_budget: yup
  //   .number()
  //   .test("budget", "Budget should be greater than 40.", function (value) {
  //     const activeStep = this.resolve(yup.ref("active_step"));
  //     if (activeStep === 1) {
  //       return yup.number().min(40).isValidSync(value);
  //     }
  //     return true;
  //   }),
  selected_locations: yup
    .array()
    .test("location", "Location is required.", function (value) {
      const activeStep = this.resolve(yup.ref("active_step"));
      if (activeStep === 1) {
        return yup.array().min(1).isValidSync(value);
      }
      return true;
    }),
  action_one: yup.object().when("active_step", {
    is: 3,
    then: () =>
      yup.object().shape({
        link: yup
          .string()
          .nullable()
          .when("_", {
            is: (_, value) => value !== null && value !== "",
            then: () => yup.string().url("Please enter valid link."),
          }),
        admin_fee: yup
          .mixed()
          .test(
            'non-negative',
            'Admin fee should be a non-negative number.',
            (value) => value === null || value === '' || value >= 0
          ),
      }),
  }),
  action_two: yup.object().when("active_step", {
    is: 3,
    then: () =>
      yup.object().shape({
        link: yup
          .string()
          .nullable()
          .when("_", {
            is: (_, value) => value !== null && value !== "",
            then: () => yup.string().url("Please enter valid link."),
          }),
        admin_fee: yup
          .mixed()
          .test(
            'non-negative',
            'Admin fee should be a non-negative number.',
            (value) => value === null || value === '' || value >= 0
          ),
      }),
  }),
  action_three: yup.object().when("active_step", {
    is: 3,
    then: () =>
      yup.object().shape({
        link: yup
          .string()
          .nullable()
          .when("_", {
            is: (_, value) => value !== null && value !== "",
            then: () => yup.string().url("Please enter valid link."),
          }),
        admin_fee: yup
          .mixed()
          .test(
            'non-negative',
            'Admin fee should be a non-negative number.',
            (value) => value === null || value === '' || value >= 0
          ),
      }),
  }),
});
