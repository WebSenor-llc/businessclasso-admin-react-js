import * as yup from "yup"

export const schema = yup.object().shape({
    type: yup.object({
        id: yup.string().required("Please select liability name."),
        label: yup.string().required("Please select liability name.")
    }),
    title: yup.string().required("Please enter title."),
    liability_type: yup.object({
        id: yup.string().required("Please select liability type."),
        label: yup.string().required("Please select liability type.")
    }),
    liability_sub_type: yup.object({
        id: yup.string().required("Please select liability sub type."),
        label: yup.string().required("Please select liability sub type.")
    }),
    date: yup.string().required("Date is required."),
    ledger_type: yup.object({
        id: yup.string().required("Please select ledger type."),
        label: yup.string().required("Please select ledger type.")
    }),
    amount: yup.number().required("Amount is required.").typeError("Amount is required.")
        .min(1, "Amount should not less than 1.")
})

export const defaultValues = {
    type: { id: '', label: '' },
    ledger_type: { id: '', label: '' },
    liability_type: { id: '', label: '' },
    liability_sub_type: { id: '', label: '' }
}

export const occuerence_options = [
    {
        id: 'One Time',
        label: 'One Time'
    },
    {
        id: 'Monthly',
        label: 'Monthly'
    },
    {
        id: 'Quarterly',
        label: 'Quarterly'
    },
    {
        id: 'Half-yearly',
        label: 'Half-yearly'
    },
    {
        id: 'Yearly',
        label: 'Yearly'
    },
]
