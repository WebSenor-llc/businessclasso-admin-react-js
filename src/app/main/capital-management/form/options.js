import * as yup from "yup"

export const ledger_types = [
    { id: "Cash", label: "Cash" },
    { id: "Bank", label: "Bank" },
    { id: "Asset", label: "Asset" },
]

export const schema = yup.object().shape({
    date: yup.string().required("Please select date."),
    amount: yup.number().required("Amount is required.")
        .typeError("Amount is required.")
        .positive("Amount must be positive."),
    ledger_types: yup.object({
        id: yup.string().required("Please select ledger type."),
        label: yup.string().required("Please select ledger type."),
    }),
    note: yup
    .string()
    .max(255, "Note cannot exceed 255 characters.")
    .nullable()
    .optional(),
})

export const defaultValues = {
    ledger_types: { id: '', label: '' }
}