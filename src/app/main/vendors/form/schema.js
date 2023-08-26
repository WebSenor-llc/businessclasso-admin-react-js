import * as yup from "yup"

export const VendorSchema = yup.object({
    vendor_id: yup.string(),
    name: yup.string().required("Name is required."),
    email: yup.string().email("Enter valid email.").required("Email is required."),
    mobile: yup.string().required("Monile is required.").min(10, "Mobile should be 10 digit").max(10, "Mobile should be 10 digit."),
    status: yup.object().shape({ id: yup.string().required("Status is required."), label: yup.string().required("Status is required.") }),
    password: yup.string().when("vendor_id", {
        is: (vendor_id) => !vendor_id || vendor_id == '',
        then: () => yup.string().required("Password is required.").min(8, "Password length should be between 8 to 16 digits.").max(16, "Password length should be between 8 to 16 digits."),
    }),
    password_confirmation: yup.string().when("vendor_id", {
        is: (vendor_id) => !vendor_id || vendor_id == '',
        then: () => yup.string().required("Password confirmation is required.").oneOf([yup.ref("password"), null], "Passwords must match"),
    }),
})
