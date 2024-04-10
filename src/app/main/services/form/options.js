import * as yup from "yup"

export const schema = yup.object().shape({
    name: yup.string().required("Service name is required."),
    category_id: yup.object({
        id: yup.string().required("Category is required."),
        label: yup.string().required("Category is required."),
    }),
    // images: yup.array().min(1, "Service images is required."),
})

export const defaultValues = {
    images: [],
    category_id: { id: '', label: '' },
}
