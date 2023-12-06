import * as yup from "yup"

export const AssetsSchema = yup.object().shape({
    type: yup.object().shape({
        id: yup.string().required("Type is required."),
        label: yup.string().required("Type is required."),
    }),
    ledger_type: yup.object().shape({
        id: yup.string().required("Ledger type is required."),
        label: yup.string().required("Ledger type is required."),
    }),
    assets_name: yup.string().required("Assets name is required."),
    amount: yup.string().required("Amount is required."),
    depreciation: yup.string().required("Depriciation is required."),
    date: yup.string().required("Migration date is required.")
});