import * as yup from "yup"

export const schema = yup.object().shape({
    total: yup.string(),
    purchase_id: yup.boolean(),
    supplier_id: yup.object({
        id: yup.string().required("Supplier is required."),
        label: yup.string("Supplier is required."),
    }),
    delivery_status: yup.object({
        id: yup.string().required("Delivery status is required."),
        label: yup.string("Delivery status is required."),
    }),
    purchase_paid: yup.string()
        .test('purchase-paid-less', 'Purchase paid amount cannot be greater than total.',
            function (value) {
                const { total } = this.parent
                if (parseFloat(value) > parseFloat(total)) {
                    return false
                }
                return true
            }).test('purchase-paid-non-negative', "Paid amount can not be negative.", function (value) {
                if (parseFloat(value) < 0) {
                    return false
                }
                return true
            }),
    date: yup.string().required("Date is required."),
    payment_method: yup.object({
        id: yup.string().required("Payment method is required."),
        label: yup.string().required("Payment method is required.")
    }),
    cheque: yup.string().when("payment_method.id", {
        is: 'Cheque',
        then: () => yup.string().required("Please upload picture of cheque.")
    }),
})

export const productSchema = yup.object().shape({
    isEdit: yup.boolean(),
    cashback_type: yup.string(),
    product_id: yup.object({
        id: yup.string().required("Product is required"),
        label: yup.string(),
    }),
    unit_id: yup.object({
        id: yup.string().required("Unit is required."),
        label: yup.string().required("Unit is required."),
    }),
    fix_cashback_amount: yup.number().nullable().transform((value, orignalValue) => (orignalValue === '' ? null : value))
        .when('cashback_type', {
            is: 'Percent',
            then: () => yup.number().nullable()
                .transform((value, orignalValue) => (orignalValue === '' ? null : value)).max(100, 'Cashback must not be greater than 100.'),
        }).test("fixCashbackAmount", "Fix cashback amount must not be greater than profit", function (value) {
            const profit = this.parent.profit
            if (value !== null && profit !== null && value > profit) {
                return this.createError({ message: 'Fix cashback amount cannot be greater than profit' });
            }
            return true;
        }),
    amount: yup.number().required("Price is required.").typeError("Price is required.")
        .min(1, "Price can not less than 1."),
    qty: yup.number().when("isEdit", {
        is: false,
        then: () => yup.number().typeError("Quantity is required.")
            .required("Quantity is required.").min(1, "Quantity can not less than 1.")
    }),
    selling_price: yup.number().typeError("Selling Price is required.")
        .required("Selling Price is required.")
        .min(1, "Selling Price can not less than 1."),
})

export const defaultValues = {
    purchase_id: false,
    supplier_id: { id: "", label: "" },
    payment_method: { id: "", label: "" },
    delivery_status: { id: "Pending", label: "Pending" },
    cheque: '',
    products: [],
    purchase_paid: '',
    total: 0
}

export const delivery_status = [
    {
        id: "Pending",
        label: "Pending"
    },
    {
        id: "Dispatched",
        label: "Dispatched"
    },
    {
        id: "Delivered",
        label: "Delivered"
    },
    {
        id: "Cancelled",
        label: "Cancelled"
    },
]

export const ProductDefaultValues = {
    unit_id: { id: "", label: "" },
    product_id: { id: "", label: "" },
    amount: "",
    qty: "1",
    per_product_price: "",
    cashback_type: 'Fixed',
    tax_type: 'inclusive',
    barcode_no: '',
    floor_no: '',
    row_no: '',
    box_no: '',
}