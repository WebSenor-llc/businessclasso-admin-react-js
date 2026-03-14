import AppConfig from "src/utils/appConfig";
import isValidUsername from "src/utils/isValidUsername";
import * as yup from "yup";

const role = localStorage.getItem(AppConfig.localRoleKey);

export const CreateAdForAdminSchema = yup.object().shape({
  active_step: 0,
  isVote: yup.boolean(),
  ad_type: yup.object().shape({
    id: yup.string().required("Ad Type is required."),
    label: yup.string().required("Ad Type is required."),
  }),
  admin_fee: yup
    .mixed()
    .test(
      "non-negative",
      "Admin fee should be a non-negative number.",
      (value) => value === null || value === "" || value >= 0,
    ),
  campaign_name: yup
    .string()
    .required("Capmaign name is required.")
    .min(3, "Campaign name must be at least 3 characters.")
    .max(50, "Campaign name cannot exceed 50 characters.")
    .test(
      "isValid",
      "This is a registered title. You can't use it.",
      function (value) {
        if (role == "super-admin") {
          return true;
        } else {
          return isValidUsername(value);
        }
      },
    ),
  campaign_description: yup
    .string()
    .nullable()
    .notRequired()
    .transform((value) => (value === "" ? null : value))
    .min(10, "If providing a description, it must be at least 10 characters.")
    .max(500, "Description cannot exceed 500 characters."),
  captions: yup
    .string()
    .test(
      "isValid",
      "This is a registered title. You can't use it.",
      function (value) {
        if (role == "super-admin") {
          return true;
        } else {
          return isValidUsername(value);
        }
      },
    ),
  banners: yup.array().when(["ad_type"], (ad_type, schema) => {
    return ad_type[0]?.id === "Video"
      ? schema.min(1, "Please Upload Video.")
      : ad_type[0]?.id === "Banners"
      ? schema.min(2, "At least 2 Banners are required.")
      : schema.min(1, "At least 1 Banner is required.");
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
    then: () => yup.string().required("Poll question is required."),
  }),
  answers: yup.array().when(["active_step", "isVote"], {
    is: (active_step, isVote) => active_step === 2 && isVote,
    then: () =>
      yup.array().of(
        yup.object().shape({
          option: yup.string().required("Option is required."),
        }),
      ),
  }),

  showEarnCommission: yup.boolean(),
  end_date: yup.string().when(["active_step", "showEarnCommission"], {
    is: (activeStep, showEarnCommission) =>
      activeStep === 2 && showEarnCommission,
    then: () => yup.string().required("Please select end date."),
  }),

  ads_multi_view_time: yup.array().when(["active_step", "showEarnCommission"], {
    is: (activeStep, showEarnCommission) =>
      activeStep === 2 && showEarnCommission,
    then: () =>
      yup.array().of(
        yup.object({
          time: yup.string().required("Time is required."),
        }),
      ),
  }),

  action_one: yup.object().when("active_step", {
    is: 3,
    then: () =>
      yup.object().shape({
        type: yup.string(),
        qty: yup.string().when("type", {
          is: (type) => type !== "" && type !== undefined && type !== null,
          then: () => yup.string().required("Quantity is required"),
          otherwise: () => yup.string().nullable(),
        }),
        rate: yup.string().when("type", {
          is: (type) => type !== "" && type !== undefined && type !== null,
          then: () => yup.string().required("Rate is required"),
          otherwise: () => yup.string().nullable(),
        }),
        customer_commission: yup.string().when("type", {
          is: (type) => type !== "" && type !== undefined && type !== null,
          then: () => yup.string().required("Customer Commission is required"),
          otherwise: () => yup.string().nullable(),
        }),
        admin_fee: yup.string().when("type", {
          is: (type) => type !== "" && type !== undefined && type !== null,
          then: () => yup.string().required("Admin Fee is required"),
          otherwise: () => yup.string().nullable(),
        }),
        amount: yup.string().when("type", {
          is: (type) => type !== "" && type !== undefined && type !== null,
          then: () => yup.string().required("Amount is required"),
          otherwise: () => yup.string().nullable(),
        }),
        admin_fee: yup
          .mixed()
          .test(
            "non-negative",
            "Admin fee should be a non-negative number.",
            (value) => value === null || value === "" || value >= 0,
          ),
      }),
  }),
  action_two: yup.object().when("active_step", {
    is: 3,
    then: () =>
      yup.object().shape({
        type: yup.string().nullable(),
        qty: yup.string().when("type", {
          is: (type) => type !== "" && type !== undefined && type !== null,
          then: () => yup.string().required("Quantity is required"),
          otherwise: () => yup.string().nullable(),
        }),
        rate: yup.string().when("type", {
          is: (type) => type !== "" && type !== undefined && type !== null,
          then: () => yup.string().required("Rate is required"),
          otherwise: () => yup.string().nullable(),
        }),
        customer_commission: yup.string().when("type", {
          is: (type) => type !== "" && type !== undefined && type !== null,
          then: () => yup.string().required("Customer Commission is required"),
          otherwise: () => yup.string().nullable(),
        }),
        admin_fee: yup.string().when("type", {
          is: (type) => type !== "" && type !== undefined && type !== null,
          then: () => yup.string().required("Admin Fee is required"),
          otherwise: () => yup.string().nullable(),
        }),
        amount: yup.string().when("type", {
          is: (type) => type !== "" && type !== undefined && type !== null,
          then: () => yup.string().required("Amount is required"),
          otherwise: () => yup.string().nullable(),
        }),
        admin_fee: yup
          .mixed()
          .test(
            "non-negative",
            "Admin fee should be a non-negative number.",
            (value) => value === null || value === "" || value >= 0,
          ),
      }),
  }),
  action_three: yup.object().when("active_step", {
    is: 3,
    then: () =>
      yup.object().shape({
        type: yup.string().nullable(),
        qty: yup.string().when("type", {
          is: (type) => type !== "" && type !== undefined && type !== null,
          then: () => yup.string().required("Quantity is required"),
          otherwise: () => yup.string().nullable(),
        }),
        rate: yup.string().when("type", {
          is: (type) => type !== "" && type !== undefined && type !== null,
          then: () => yup.string().required("Rate is required"),
          otherwise: () => yup.string().nullable(),
        }),
        customer_commission: yup.string().when("type", {
          is: (type) => type !== "" && type !== undefined && type !== null,
          then: () => yup.string().required("Customer Commission is required"),
          otherwise: () => yup.string().nullable(),
        }),
        admin_fee: yup.string().when("type", {
          is: (type) => type !== "" && type !== undefined && type !== null,
          then: () => yup.string().required("Admin Fee is required"),
          otherwise: () => yup.string().nullable(),
        }),
        amount: yup.string().when("type", {
          is: (type) => type !== "" && type !== undefined && type !== null,
          then: () => yup.string().required("Amount is required"),
          otherwise: () => yup.string().nullable(),
        }),
        admin_fee: yup
          .mixed()
          .test(
            "non-negative",
            "Admin fee should be a non-negative number.",
            (value) => value === null || value === "" || value >= 0,
          ),
      }),
  }),
});
