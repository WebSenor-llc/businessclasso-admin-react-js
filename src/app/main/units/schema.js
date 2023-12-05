import * as yup from "yup"

export const UnitSchema = yup.object().shape({
    name: yup.string().required("Name is required."),
    short_name: yup.string().required("Short name is required."),
    status: yup.object().shape({
        id: yup.string().required("Status is required."),
        label: yup.string().required("Status is required."),
    }),
})