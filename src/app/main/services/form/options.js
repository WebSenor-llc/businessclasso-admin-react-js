import * as yup from "yup";

export const schema = yup.object().shape({
  name: yup.string().required("Service name is required."),
  category_id: yup.object({
    id: yup.string().required("Category is required."),
    label: yup.string().required("Category is required."),
  }),
  price: yup
    .number()
    .typeError("Price is required.")
    .required("Price is required.")
    .min(1, "Price should not less than 1."),
  cashback_value: yup
    .number()
    .nullable()
    .transform((value, orignalValue) => (orignalValue === "" ? null : value))
    .when("cashback_type", {
      is: "Percent",
      then: () =>
        yup
          .number()
          .nullable()
          .transform((value, orignalValue) =>
            orignalValue === "" ? null : value
          )
          .max(100, "Cashback must not be greater than 100."),
    })
    .test(
      "fixCashbackAmount",
      "Cashback amount must not be greater than price",
      function (value) {
        const price = this.parent.price;
        if (value !== null && price !== null && value > price) {
          return this.createError({
            message: "Cashback amount cannot be greater than price",
          });
        }
        return true;
      }
    ),

  // images: yup.array().min(1, "Service images is required."),
});

export const defaultValues = {
  images: [],
  category_id: { id: "", label: "" },
  hsn_code: { id: "", label: "" },
  price: "",
  tax: { id: "", label: "" },
  tax_type: "exclusive",
  cashback_value: "",
  cashback_type: "Fixed",
};
