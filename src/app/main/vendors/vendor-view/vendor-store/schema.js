import * as yup from "yup"

export const VendorStoreSchema = yup.object({
    store_id: yup.string(),
    business_name: yup.string().required("Business name is required."),
    email: yup.string().email("Enter valid email.").required("Email is required."),
    status: yup.object().shape({ id: yup.string().required("Status is required."), label: yup.string().required("Status is required.") }),
    password: yup.string().when("store_id", {
        is: (store_id) => !store_id || store_id == '',
        then: () => yup.string().required("Password is required.").min(8, "Password length should be between 8 to 16 digits.").max(16, "Password length should be between 8 to 16 digits."),
    }),
    password_confirmation: yup.string().when("store_id", {
        is: (store_id) => !store_id || store_id == '',
        then: () => yup.string().required("Password confirmation is required.").oneOf([yup.ref("password"), null], "Passwords must match"),
    }),
    business_type: yup.string().required("Business type is required."),
    area: yup.object({
        id: yup.string().required("Area is required."),
        label: yup.string().required("Area is required."),
    }),
    tehsil: yup.string().required("Tehsil is required."),
    ward_no: yup.string().required("Ward number is required."),
    pincode: yup.string().required("Pincode is required."),
    bank_name: yup.string().required("Bank name is required."),
    account_number: yup.string().required("Account number is required."),
    account_holder_name: yup.string().required("Account holder name is required."),
    ifsc_code: yup.string().required("IFSC code is required.")
})
