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
    payable_amount: yup.number().transform((value, originalValue) => {
        if (originalValue === "") {
            return null;
        }
        return value;
    }).nullable().test("is-greater-than-total", 'Payable amount must not be greater than total',
        function (value) {
            if (value === undefined || value === null) {
                return true;
            }

            const total = this.parent.total;
            return value <= total;
        }).test("is-less-than-one", "Payable amount must not be less than one.",
            function (value) {
                if (parseFloat(value) < 0) {
                    return false
                }
                return true
            }),
})