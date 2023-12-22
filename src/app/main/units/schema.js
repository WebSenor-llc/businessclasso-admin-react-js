import * as yup from "yup";

export const UnitSchema = yup.object().shape({
  fields: yup.array(
    yup.object().shape({
      name: yup.string().required("Name is required."),
    })
  ),
});
