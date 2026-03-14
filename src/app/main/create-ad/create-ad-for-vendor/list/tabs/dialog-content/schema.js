import * as yup from "yup";

export const PublishAdDialogSchema = yup.object().shape({
  actionType: yup.string(),
  // date: yup.string().when('actionType', {
  //     is: 'Pause',
  //     then: () => yup.string().required("Please select date.")
  // }),
  reason: yup.string().when("actionType", {
    is: "Backout",
    then: () =>
      yup
        .string()
        .required("Reasong is required.")
        .min(10, "Please provide at least 10 characters for the reason.")
        .max(200, "Reason must be 200 characters or less.")
        .trim(),
  }),
});
