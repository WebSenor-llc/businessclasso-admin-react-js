import isValidUsername from "src/utils/isValidUsername";
import * as yup from "yup"

export const VendorSchema = yup.object({
    vendor_id: yup.string(),
    name: yup.string().required("Name is required.")
        .test("isValid", "This is a registered title. You can't use it.", function (value) {
            return isValidUsername(value)
        }),
    dob: yup.string().required("Date of birth is required."),
    username: yup.string().required('User Name is required')
        .test("isValid", "This is a registered title. You can't use it.", function (value) {
            return isValidUsername(value)
        }),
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
    aadhar_no: yup.string().test('is-aadhaar', 'Aadhar number should be 12 digit.', (value) => {
        if (!value) return true; // Allow empty values
        return /^[0-9]{12}$/.test(value); // Check if Aadhaar is 12 digits
    }),
    business_name: yup.string().required("Business name is required.")
        .test("isValid", "This is a registered title. You can't use it.", function (value) {
            return isValidUsername(value)
        }),
    /* pincode: yup.string().required("Pincode is required.")
        .min(6, 'Pincode length should 6 digits only.')
        .max(6, 'Pincode length should 6 digits only.'), */
    /*  area: yup.object({
         id: yup.string().required("Area is required."),
         label: yup.string().required("Area is required."),
     }), */
    /*  tehsil: yup.string().required("Tehsil is required."),
     ward_no: yup.string().required("Ward number is required."), */
    gender: yup.object({
        id: yup.string().required("Gender is required."),
        label: yup.string().required("Gender is required."),
    }),
    religion: yup.object({
        id: yup.string().required("Religion is required."),
        label: yup.string().required("Religion is required."),
    }),

    occupation: yup.object({
        id: yup.string().required("Occupation is required."),
        label: yup.string().required("Occupation is required."),
    }),
    qualification: yup.object({
        id: yup.string().required("qualification is required."),
        label: yup.string().required("qualification is required."),
    }),
},

)
