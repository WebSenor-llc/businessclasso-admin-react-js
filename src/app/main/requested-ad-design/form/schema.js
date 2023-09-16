import * as yup from "yup"

export const schema = yup.object().shape({
    status: yup.object({
        id: yup.string().required("Status is required."),
        label: yup.string().required("Status is required.")
    }),
    final_cost: yup.string().required("Final Cost is required.")
})
