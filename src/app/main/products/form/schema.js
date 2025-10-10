import * as yup from "yup"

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
});