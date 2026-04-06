import * as yup from "yup";
import isValidUsername from "src/utils/isValidUsername";

const advertisementDetailsSchema = yup.object({
  ad_type: yup.string().required("Ad Type is required"),
  screen_ads_duration: yup.string().required("Screen Ad Duration is required"),
  campaign_name: yup
    .string()
    .required("Campaign name is required.")
    .min(3, "Campaign name must be at least 3 characters.")
    .max(50, "Campaign name cannot exceed 50 characters.")
    .test(
      "isValid",
      "This is a registered title. You can't use it.",
      function (value) {
        return isValidUsername(value);
      },
    ),
  captions: yup
    .string()
    .test(
      "isValid",
      "This is a registered title. You can't use it.",
      function (value) {
        return isValidUsername(value);
      },
    ),
  banners: yup.mixed().required("Banner is required"),
});

const screenDetailsSchema = yup.object({
  selected_locations: yup.array().min(1, "Please select at least one location"),
  selected_screens: yup.array().min(1, "Please select at least one screen"),
  digital_ad_duration: yup
    .number()
    .required("Duration is required")
    .typeError("Duration is required"),
});

const digitalScreenAdSchema = [
  advertisementDetailsSchema,
  screenDetailsSchema,
  yup.object({}),
];

export default digitalScreenAdSchema;
