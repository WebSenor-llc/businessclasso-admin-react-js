import * as yup from "yup"

export const schema = yup.object().shape({
    sale_total: yup.number(),
    payment_method: yup.string().required("Please select payment method."),
    cheque: yup.string().when("payment_method", {
        is: 'Cheque',
        then: () => yup.string().required("Please upload picture of cheque.")
    }),
    cheque_no: yup.string().when("payment_method", {
        is: 'Cheque',
        then: () => yup.string().required("Please enter cheque number.")
    }),
    due_date: yup.string().when("payment_method", {
        is: (value) => ['Cheque', "Credit"].includes(value),
        then: () => yup.string().required("Due date is required."),
    }),
    gst_category: yup.object({
        id: yup.string().required('Please select GST category.'),
        label: yup.string().required('Please select GST category.'),
    }),
    customer: yup.object({
        label: yup.string().required("Please select customer.")
    }).test("is-null", "Please select customer", function (value) {
        if (value == null) {
            return false
        }
        return true
    }),
    phone: yup.string()
        .required("Phone is required.")
        .typeError("Phone is required.")
        .min(10, "Phone must be 10 digits.")
        .max(10, "Phone must be 10 digits"),
    state: yup.object().when("isTaxRequired", {
        is: true,
        then: () => yup.object({
            label: yup.string().required("Please select state.")
        })
    }),
    products: yup.array().min(1, "Please select atleast one product."),
    payable_amount: yup.string()
        .test('purchase-paid-less', 'Received amount cannot be greater than total.',
            function (value) {
                const { sale_total } = this.parent
                if (parseFloat(value) > parseFloat(sale_total)) {
                    return false
                }
                return true
            }).test('purchase-paid-non-negative', "Received amount can not be negative.", function (value) {
                if (parseFloat(value) < 0) {
                    return false
                }
                return true
            }).test('equal-to-amount', "Received amount can not be equal to total amount when payment method is credit", function (value) {
                const { payment_method, sale_total } = this.parent
                if (payment_method === 'Credit' && parseFloat(value) === parseFloat(sale_total)) {
                    return false
                }
                return true
            }),
})
