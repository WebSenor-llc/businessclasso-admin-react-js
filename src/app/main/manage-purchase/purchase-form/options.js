import * as yup from "yup"

export const schema = yup.object().shape({
    total: yup.string(),
    purchase_id: yup.boolean(),
    supplier_id: yup.object({
        id: yup.string().required("Supplier is required."),
        label: yup.string("Supplier is required."),
    }),
    delivery_status: yup.string().required("Delivery status is required."),
    purchase_paid: yup.string()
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
    date: yup.string().required("Date is required."),
    payment_method: yup.string().required("Payment method is required."),
    cheque: yup.string().when("payment_method", {
        is: 'Cheque',
        then: () => yup.string().required("Please upload picture of cheque.")
    }),
    due_date: yup.string().when("payment_method", {
        is: 'Credit',
        then: () => yup.string().required("Due date is requied.")
    }),
})

export const productSchema = yup.object().shape({
    isSettle: yup.boolean(),
    settleQTY: yup.number(),
    settlePrice: yup.number(),
    cashback_type: yup.string(),
    is_imei: yup.boolean(),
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
            if (value != 0 && value !== null && profit !== null && value > profit) {
                return this.createError({ message: 'Fix cashback amount cannot be greater than profit' });
            }
            return true;
        }).test("isNegative", "Fix cashback amount cannot be in negative.", function (value) {
            if (value < 0) {
                return false
            }
            return true
        }),
    alert_stock: yup.number().nullable().transform((value, orignalValue) => (orignalValue === '' ? null : value))
        .test("isNegative", "Alert stock cannot be in negative.", function (value) {
            if (value < 0) {
                return false
            }
            return true
        }),
    amount: yup.number()
        .required("Price is required.")
        .typeError("Price is required.")
        .positive("Price must be positive.")
        .test("amount", 'Price cannot be greater than Selling Price', function (value) {
            const sellingPrice = this.resolve(yup.ref("selling_price"))
            return !sellingPrice || value <= sellingPrice
        })
        .test("amount", 'Price cannot be greater than Sold Price', function (value) {
            const { isSettle, settlePrice } = this.parent
            if (isSettle && value > settlePrice) {
                return false
            }
            return true
        }),
    qty: yup.number()
        .typeError("Quantity is required.")
        .required("Quantity is required.")
        .min(1, "Quantity can not less than 1.")
        .when("isSettle", (isSettle, schema) => {
            if (isSettle) {
                return schema.min(yup.ref("settleQTY"), "Quantity cannot be less than sold quantity.")
            }
            return schema
        }),
    imei_no: yup.array().when("is_imei", {
        is: true,
        then: () => yup.array().of(
            yup.object().shape({
                no: yup.number()
                    .typeError("IMEI/Serial number is required.")
                    .required("IMEI/Serial number is required.")
                    .test('is-fifteen-digits', 'IMEI/Serial number must be 15 digits.',
                        function (value) {
                            return String(value).length === 15;
                        }
                    )
            })
        )
    }),
    selling_price: yup.number()
        .typeError("Selling Price is required.")
        .required("Selling Price is required.")
        .min(1, "Selling Price can not less than 1.")
        .when('amount', (amount, schema) => {
            if (amount) {
                return schema.min(amount, "Selling Price cannot be less than Purchase Price");
            }
            return schema;
        }),
    isGstRequired: yup.boolean(),
    tax: yup.object().when("isGstRequired", {
        is: true,
        then: () => yup.object({
            id: yup.string().required("Tax is required."),
            label: yup.string().required("Tax is required."),
        })
    }),
})

export const defaultValues = {
    purchase_id: false,
    supplier_id: { id: "", label: "" },
    cheque: '',
    products: [],
    purchase_paid: '',
    total: 0,
    delivery_status: 'Received',
    payment_method: 'Cash'
}

export const delivery_status = [
    {
        id: "Pending",
        label: "PENDING"
    },
    {
        id: "Dispatched",
        label: "DISPATCHED"
    },
    {
        id: "Received",
        label: "RECEIVED"
    },
]

export const ProductDefaultValues = {
    unit_id: { id: "", label: "" },
    product_id: { id: "", label: "" },
    hsn_code: { id: "", label: "" },
    tax: { id: '', label: '' },
    amount: "",
    qty: "1",
    per_product_price: "",
    cashback_type: 'Fixed',
    tax_type: 'inclusive',
    barcode_no: '',
    floor_no: '',
    row_no: '',
    box_no: '',
    isGstRequired: false,
    isSettle: false,
    settleQTY: 0,
    settlePrice: 0,
    is_imei: false,
    imei_no: []
}
