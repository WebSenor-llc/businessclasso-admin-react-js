import * as yup from "yup"

export const MetaCategoryScehma = yup.object().shape({
    dynamicFields: yup.array().of(
        yup.object().shape({
            name: yup.string().required("Name is required."),
            status: yup.object({
                id: yup.string().required("Status is required."),
                label: yup.string().required("Status is required."),
            })
        })
    )
})