import * as yup from "yup"

export const schema = yup.object().shape({
    sale_total: yup.number(),
    customer: yup.object({
        label: yup.string().required("Please select customer")
    }),
    phone: yup.string("Phone is required.").typeError("Phone is required.")
        .min(10, "Phone must be 10 digits.").max(10, "Phone must be 10 digits"),
    products: yup.array().min(1, "Please select atleast one product."),
    payable_amount: yup.number().transform((value, originalValue) => {
        if (originalValue === "") {
            return null;
        }
        return value;
    }).nullable().test("is-less-than-total", 'Payable amount must not be greater than total',
        function (value) {
            if (value === undefined || value === null) {
                return true;
            }
            const total = this.parent.sale_total;
            return value <= total;
        }).test("is-less-than-one", "Payable amount must not be less than one.",
            function (value) {
                if (parseFloat(value) < 0) {
                    return false
                }
                return true
            }),
})
