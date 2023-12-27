import * as yup from "yup"

export const schema = yup.object().shape({
    isRequestedUser: yup.boolean(),
    customer: yup.object().shape({
        id: yup.string().required("Please select customer."),
        label: yup.string().required("Please select customer.")
    }),
    state: yup.object().shape({
        id: yup.string().required("Please select state."),
        label: yup.string().required("Please select state.")
    }),
    payment_method: yup.string().required("Payment method is required."),
    cheque: yup.string().when("payment_method", {
        is: "Cheque",
        then: () => yup.string().required("Please upload picture of cheque.")
    }),
    cheque_date: yup.string().when("payment_method", {
        is: 'Cheque',
        then: () => yup.string().required("Please select cheque date.")
    }),
    due_date: yup.string().when("payment_method", {
        is: 'Credit',
        then: () => yup.string().required("Due date is requied.")
    }),
    delivery_status: yup.string().required("Delivery status is required."),
    products: yup.array().min(1, "Please select atleast one product."),
    total: yup.number(),
    payable_amount: yup.string()
        .test('purchase-paid-less', 'Received amount cannot be greater than total.',
            function (value) {
                const { total } = this.parent
                if (parseFloat(value) > parseFloat(total)) {
                    return false
                }
                return true
            }).test('purchase-paid-non-negative', "Received amount can not be negative.", function (value) {
                if (parseFloat(value) < 0) {
                    return false
                }
                return true
            }).test('equal-to-amount', "Received amount can not be equal to total amount when payment method is credit", function (value) {
                const { payment_method, total } = this.parent
                if (payment_method === 'Credit' && parseFloat(value) === parseFloat(total)) {
                    return false
                }
                return true
            }),
})