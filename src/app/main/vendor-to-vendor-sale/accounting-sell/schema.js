import * as yup from "yup"

export const schema = yup.object().shape({
    isRequestedUser: yup.boolean(),
    sell_for: yup.object().when("isRequestedUser", {
        is: false,
        then: () => yup.object().shape({
            id: yup.string().required("Sell for is required."),
            label: yup.string().required("Sell for is required.")
        })
    }),
    customer_id: yup.object().when(["isRequestedUser", "sell_for.id"], {
        is: (isRequestedUser, sellForId) => !isRequestedUser && sellForId === 'Customer',
        then: () => yup.object().shape({
            id: yup.string().required("Please select customer."),
            label: yup.string().required("Please select customer.")
        }),
        otherwise: () => yup.object().shape({
            id: yup.string().nullable(),
            label: yup.string().nullable(),
        }),
    }),
    vendor_id: yup.object().when(["isRequestedUser", "sell_for.id"], {
        is: (isRequestedUser, sellForId) => !isRequestedUser && sellForId === 'Partner',
        then: () => yup.object().shape({
            id: yup.string().required("Please select partner."),
            label: yup.string().required("Please select partner.")
        }),
        otherwise: () => yup.object().shape({
            id: yup.string().nullable(),
            label: yup.string().nullable(),
        }),
    }),
    payment_method: yup.object().shape({
        id: yup.string().required("Payment method is required."),
        label: yup.string().required("Payment method is required.")
    }),
    cheque: yup.string().when("payment_method.id", {
        is: "Cheque",
        then: () => yup.string().required("Please upload picture of cheque.")
    }),
    cheque_date: yup.string().when("payment_method.id", {
        is: 'Cheque',
        then: () => yup.string().required("Please select cheque date.")
    }),
    due_date: yup.string().when("payment_method.id", {
        is: 'Credit',
        then: () => yup.string().required("Due date is requied.")
    }),
    delivery_status: yup.object().shape({
        id: yup.string().required("Delivery status is required."),
        label: yup.string().required("Delivery status is required.")
    }),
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