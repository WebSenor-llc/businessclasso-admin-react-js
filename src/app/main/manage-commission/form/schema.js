import * as yup from "yup"

export const ManageCommissionSchema = yup.object({
    type: yup.object().shape({
        id: yup.string().required("Type is required."),
        label: yup.string().required("Type is required.")
    }),
    action_type: yup.object().shape({
        id: yup.string().required("Action type is required."),
        label: yup.string().required("Action type is required.")
    }),
    status: yup.object().shape({
        id: yup.string().required("Status type is required."),
        label: yup.string().required("Status type is required.")
    }),
    amount: yup.string().required("Amount is required."),
    admin_fee: yup.string().required("Admin fee is required."),
    commission: yup.string().required("Commission fee is required."),
    other_fee: yup.string().required("Other fee is required."),
})
