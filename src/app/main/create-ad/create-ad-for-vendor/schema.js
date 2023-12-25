import * as yup from "yup";

export const CreateAdForVendorSchema = yup.object().shape({
  active_step: 0,
  isVote: yup.boolean(),
  vendor_id: yup.object().shape({
    id: yup.string().required("Partner is required."),
    label: yup.string().required("Partner is required."),
  }),
  store_id: yup.object().shape({
    id: yup.string().required("Business is required."),
    label: yup.string().required("Business is required."),
  }),
  ad_type: yup.object().shape({
    id: yup.string().required("Ad Type is required."),
    label: yup.string().required("Ad Type is required."),
  }),
  commission: yup.number().min(0, "Commission is required."),
  admin_fee: yup
    .mixed()
    .test(
      'non-negative',
      'Admin fee should be a non-negative number.',
      (value) => value === null || value === '' || value >= 0
    ),
  campaign_name: yup.string().required("Capmaign name is required."),
  banners: yup.array().when(['ad_type'], (ad_type, schema) => {
    return ad_type[0]?.id === 'Banners'
      ? schema.min(2, 'At least 2 Banners are required.')
      : schema.min(1, 'At least 1 Banner is required.');
  }),
  selected_locations: yup
    .array()
    .test("location", "Location is required.", function (value) {
      const activeStep = this.resolve(yup.ref("active_step"));
      if (activeStep === 1) {
        return yup.array().min(1).isValidSync(value);
      }
      return true;
    }),
  question: yup.string().when(["active_step", "isVote"], {
    is: (active_step, isVote) => active_step === 2 && isVote,
    then: () => yup.string().required("Poll question is required.")
  }),
  answers: yup.array().when(["active_step", "isVote"], {
    is: (active_step, isVote) => active_step === 2 && isVote,
    then: () => yup.array().of(
      yup.object().shape({
        option: yup.string().required("Option is required.")
      })
    )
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
