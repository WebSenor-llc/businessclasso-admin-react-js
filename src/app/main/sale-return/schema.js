import * as yup from "yup"

export const SaleReturnSchema = yup.object().shape({
    dynamicFields: yup.array().of(
        yup.object().shape({
            return_qty: yup
                .number()
                .nullable()
                .max(yup.ref('quantity'), 'Return quantity cannot exceed quantity')
        })
    ),
})