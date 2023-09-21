import * as yup from "yup"

export const ManagePrintingSchema = yup.object().shape({
    title: yup.string().required("Title is required."),
    price: yup.string().required("Price is required.")
        .test("no-zero", "Price can not be zero.",
            value => value != '0'
        ),
    status: yup.object({
        id: yup.string().required("Status is required."),
        label: yup.string().required("Status is required.")
    }),
    banners: yup.string().required("Image is required.")
})