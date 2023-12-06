import * as yup from "yup"

export const schema = yup.object().shape({
    product_id: yup.string(),
    category_id: yup.object({
        id: yup.string().required("Category is required."),
        label: yup.string().required("Category is required."),
    }),
    unit_id: yup.object({
        id: yup.string().required("Unit is required."),
        label: yup.string().required("Unit is required.")
    }),
    productImages: yup.array().min(1, "Product images is required."),
    name: yup.string().required("Product name is required."),
    status: yup.object({
        id: yup.string().required("Status is required"),
        label: yup.string().required("Status is required"),
    }),
});