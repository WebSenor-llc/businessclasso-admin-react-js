import * as yup from "yup"

export const AssetsSchema = yup.object().shape({
    assets_type: yup.object({
        id: yup.string().required("Assets type is required."),
        label: yup.string().required("Assets type is required."),
    }),
    assets_sub_type: yup.object({
        id: yup.string().required("Assets sub type is required."),
        label: yup.string().required("Assets sub type is required."),
    }),
    type: yup.object().shape({
        id: yup.string().required("Type is required."),
        label: yup.string().required("Type is required."),
    }),
    ledger_type: yup.string().required("Ledger type is required."),
    assets_name: yup.string().required("Assets name is required."),
    amount: yup.string().required("Amount is required."),
    // depreciation: yup.string().required("Depriciation is required.")
    //     .max(100, "Depriciation can not be greater than 100."),
    date: yup.string().required("Migration date is required.")
});