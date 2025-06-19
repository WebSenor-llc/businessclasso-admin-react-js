import isValidUsername from "src/utils/isValidUsername";
import * as yup from "yup";

const gstNumberPattern = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z][Z][0-9A-Z]$/;

export const ProductSchema = yup.object().shape({
  isGlobal: yup.boolean(),
  barcode_no: yup.lazy((value) => {
    if (value !== null && value !== undefined && value !== "") {
      return yup.string().min(6, "Enter minimum 6 digits for barcode.");
    }
    return yup.string().nullable();
  }),
  product_id: yup.string(),
  category_id: yup.object({
    id: yup.string().required("Category is required."),
    label: yup.string().required("Category is required."),
  }),
  unit_id: yup.object().when("isGlobal", {
    is: false,
    then: () =>
      yup.object({
        id: yup.string().required("Unit is required."),
        label: yup.string().required("Unit is required."),
      }),
  }),
  productImages: yup.array().when("isGlobal", {
    is: false,
    then: () => yup.array().min(1, "Product images is required."),
  }),
  name: yup.object({
    label: yup.string().required("Product name is required."),
  }),
  type: yup.string(),
  price: yup
    .number()
    .nullable()
    .transform((val, orignalVal) => (orignalVal == "" ? null : val))
    .when("type", {
      is: "Service",
      then: () =>
        yup
          .number()
          .typeError("Price is required.")
          .required("Price is required.")
          .min(1, "Price should not less than 1."),
    }),
  cashback_value: yup
    .number()
    .nullable()
    .transform((value, originalValue) => (originalValue === "" ? null : value))
    .when("type", {
      is: "Service",
      then: (schema) =>
        schema
          .when("cashback_type", {
            is: "Percent",
            then: () =>
              yup
                .number()
                .nullable()
                .transform((value, originalValue) =>
                  originalValue === "" ? null : value
                )
                .max(100, "Cashback must not be greater than 100."),
          })
          .test(
            "fixCashbackAmount",
            "Cashback amount must not be greater than price",
            function (value) {
              const price = this.parent.price;
              if (value !== null && price !== null && value > price) {
                return this.createError({
                  message: "Cashback amount cannot be greater than price",
                });
              }
              return true;
            }
          ),
    }),
});

export const MySupplierSchema = yup.object().shape({
  // is_gst_required: yup.boolean(),
  name: yup
    .string()
    .required("Name is required.")
    .test(
      "isValid",
      "This is a registered title. You can't use it.",
      function (value) {
        return isValidUsername(value);
      }
    ),
  // email: yup.string().required("Email is required."),
  city: yup.string().required("City is required."),
  state: yup.string().required("State is required."),
  pincode: yup
    .string()
    .required("Pincode is required.")
    .min(6, "Pincode length should be 6 digits only.")
    .max(6, "Pincode length should be 6 digits only."),
  // gst_no: yup.string().when("is_gst_required", {
  //   is: true,
  //   then: () => yup
  //     .string().required("GST is required.")
  //     .matches(gstNumberPattern, 'Invalid GST number format.')
  // }),
  phone: yup
    .string()
    .required("Phone is required.")
    .min(10, "Phone number should not be less than 10.")
    .max(10, "Phone number should not be greater than 10."),
});

export const ManagePurchaseSchema = yup.object().shape({
  total: yup.string(),
  purchase_id: yup.boolean(),
  supplier_id: yup.object({
    id: yup.string().required("Supplier is required."),
    label: yup.string("Supplier is required."),
  }),
  remark: yup.string().required("Purchase note is required."),
  delivery_status: yup.object({
    id: yup.string().required("Delivery status is required."),
    label: yup.string("Delivery status is required."),
  }),
  purchase_paid: yup
    .string()
    .test(
      "purchase-paid-less",
      "Purchase paid amount cannot be greater than total.",
      function (value) {
        const { total } = this.parent;
        if (parseFloat(value) > parseFloat(total)) {
          return false;
        }
        return true;
      }
    )
    .test(
      "purchase-paid-non-negative",
      "Paid amount can not be negative.",
      function (value) {
        if (parseFloat(value) < 0) {
          return false;
        }
        return true;
      }
    ),
  date: yup.string().required("Date is required."),
  payment_method: yup.object({
    id: yup.string().required("Payment method is required."),
    label: yup.string().required("Payment method is required."),
  }),
  cheque: yup.string().when("payment_method.id", {
    is: "Cheque",
    then: () => yup.string().required("Please upload picture of cheque."),
  }),
  dynamicFields: yup.array().when("purchase_id", {
    is: false,
    then: () =>
      yup.array().of(
        yup.object().shape({
          product_id: yup.object({
            id: yup.string().required("Product is required"),
            label: yup.string(),
          }),
          unit_id: yup.object({
            id: yup.string().required("Unit is required."),
            label: yup.string().required("Unit is required."),
          }),
          cashback_type: yup.string(),
          fix_cashback_amount: yup
            .number()
            .nullable()
            .transform((value, orignalValue) =>
              orignalValue === "" ? null : value
            )
            .when("cashback_type", {
              is: "Percent",
              then: () =>
                yup
                  .number()
                  .nullable()
                  .transform((value, orignalValue) =>
                    orignalValue === "" ? null : value
                  )
                  .max(100, "Cashback must not be greater than 100."),
            })
            .test(
              "fixCashbackAmount",
              "Fix cashback amount must not be greater than profit",
              function (value) {
                const profit = this.parent.profit;
                if (value !== null && profit !== null && value > profit) {
                  return this.createError({
                    message:
                      "Fix cashback amount cannot be greater than profit",
                  });
                }
                return true;
              }
            ),
          amount: yup.string().required("Price is required."),
          qty: yup
            .number()
            .typeError("Quantity is required.")
            .required("Quantity is required.")
            .min(1, "Quantity should not less than 1."),
          selling_price: yup
            .number()
            .typeError("Selling Price is required.")
            .required("Selling Price is required.")
            .min(1, "Selling Price should not less than 1."),
        })
      ),
  }),
});

export const AddExpensesSchema = yup.object().shape({
  expenses_id: yup.object({
    id: yup.string().required("Expenses head is required."),
    label: yup.string().required("Expenses head is required."),
  }),
  amount: yup
    .string()
    .required("Amount is required.")
    .max(8, "Amount must be less than 8 digits."),
});

export const QuotationSchema = yup.object().shape({
  active_step: 0,
  dynamicFields: yup.array().when("active_step", {
    is: 1,
    then: () =>
      yup.array().of(
        yup.object().shape({
          product_id: yup.object().shape({
            id: yup.string().required("Product is required."),
            label: yup.string().required("Product is required."),
          }),
          price: yup
            .number()
            .typeError("Price is required.")
            .required("Price is required.")
            .min(1, "Price should not less than 1."),
          qty: yup
            .number()
            .typeError("Quantity is required.")
            .test(
              "Quantity",
              "Quantity can not exceed stock.",
              function (value) {
                if (value === undefined || value === "") {
                  return true;
                }
                const stock = this.parent.stock;
                return value <= stock;
              }
            )
            .min(1, "Quantity should not less than 1."),
          fix_cashback_amount: yup
            .number()
            .nullable()
            .transform((value, orignalValue) =>
              orignalValue === "" ? null : value
            )
            .when("cashback_type", {
              is: "Percent",
              then: () =>
                yup
                  .number()
                  .nullable()
                  .transform((value, orignalValue) =>
                    orignalValue === "" ? null : value
                  )
                  .max(100, "Cashback must not be greater than 100."),
            })
            .test(
              "fixCashbackAmount",
              "Fix cashback amount must not be greater than profit",
              function (value) {
                const profit = this.parent.profit;
                if (value !== null && profit !== null && value > profit) {
                  return this.createError({
                    message:
                      "Fix cashback amount cannot be greater than profit",
                  });
                }
                return true;
              }
            ),
        })
      ),
  }),
  total: yup.number(),
  payment_method: yup.array().when("active_step", {
    is: 2,
    then: () => yup.array().min(1, "Payment method is required."),
  }),
  payable_amount: yup.number().when("active_step", {
    is: 2,
    then: () =>
      yup
        .number()
        .transform((value, orignalValue) => {
          if (orignalValue === "") {
            return null;
          }
          return value;
        })
        .nullable()
        .test(
          "is-less-than-total",
          "Payable amount must not be greater than total",
          function (value) {
            if (value === undefined || value === null) {
              return true;
            }
            const total = this.parent.total;
            return value <= total;
          }
        ),
  }),
});

export const AssetsSchema = yup.object().shape({
  assets_type: yup.object({
    id: yup.string().required("Assets type is required."),
    label: yup.string().required("Assets type is required."),
  }),
  assets_sub_type: yup.object({
    id: yup.string().required("Assets sub type is required."),
    label: yup.string().required("Assets sub type is required."),
  }),
  ledger_type: yup.string().required("Ledger type is required."),
  assets_name: yup.string().required("Assets name is required."),
  amount: yup
    .number()
    .required("Amount is required.")
    .positive("Amount must be positive."),
  depreciation: yup
    .number()
    .nullable()
    .transform((value, orignalValue) => (orignalValue === "" ? null : value))
    .min(0, "Depriciation can not be less than 1.")
    .max(100, "Depriciation can not be greater than 100."),
  date: yup.string().required("Migration date is required."),
});
