import * as yup from "yup";

export const schema = yup.object().shape({
  barcode_no: yup.lazy((value) => {
    if (value !== null && value !== undefined && value !== "") {
      return yup.string().min(6, "Enter minimum 6 digits for barcode.");
    }
    return yup.string().nullable();
  }),
  product_id: yup.string(),
  category_id: yup.object({
    id: yup.string().required("Category is required."),
    label: yup.string().required("Category is required."),
  }),
  unit_id: yup.object({
    id: yup.string().required("Unit is required."),
    label: yup.string().required("Unit is required."),
  }),
  productImages: yup.array().when("type", {
    is: "Product",
    then: () => yup.array().min(1, "Product images is required."),
  }),
  name: yup.object({
    label: yup.string().required("Product name is required."),
  }),
  type: yup.string(),

  is_purchase_required: yup.number(),

  cashback_type: yup.string(),
  cashback_value: yup
    .number()
    .nullable()
    .transform((value, originalValue) => (originalValue === "" ? null : value))
    .when(["type", "cashback_type", "is_purchase_required"], {
      is: (type, cashback_type, is_purchase_required) =>
        (type === "Service" || is_purchase_required === 0) &&
        cashback_type === "Percent",
      then: (schema) =>
        schema
          .max(100, "Cashback must not be greater than 100.")
          .required("Cashback value is required"),
      otherwise: (schema) => schema.notRequired(),
    }),

  price: yup.number().when(["type", "is_purchase_required"], {
    is: (type, is_purchase_required) =>
      type === "Service" || is_purchase_required === 0,
    then: (schema) =>
      schema
        .required("Price is required.")
        .typeError("Price is required.")
        .positive("Price must be positive"),
    otherwise: (schema) => schema.notRequired(),
  }),

  isGstRequired: yup.boolean(),

  tax: yup
    .object({
      id: yup.string(),
      label: yup.string(),
    })
    .nullable()
    .when(["type", "isGstRequired", "is_purchase_required"], {
      is: (type, isGstRequired, is_purchase_required) =>
        (type === "Service" || is_purchase_required === 0) &&
        isGstRequired === true,
      then: (schema) =>
        schema.shape({
          id: yup.string().required("Tax is required."),
        }),
      otherwise: (schema) => schema.notRequired(),
    }),
});
