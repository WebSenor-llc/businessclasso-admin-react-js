import isValidUsername from "src/utils/isValidUsername";
import * as yup from "yup"

export const CustomerSchema = yup.object({
  customer_id: yup.string(),
  name: yup.string().required("Name is required.")
    .test("isValid", "This is a registered title. You can't use it.", function (value) {
      return isValidUsername(value)
    }),
  email: yup.string().email("Enter valid email.").required("Email is required."),
  dob: yup.string().required("Date of Birth is required."),
  mobile: yup.string().required("Monile is required.").min(10, "Mobile should be 10 digit").max(10, "Mobile should be 10 digit."),
  status: yup.object().shape({ id: yup.string().required("Status is required."), label: yup.string().required("Status is required.") }),
  password: yup.string().when("customer_id", {
    is: (customer_id) => !customer_id || customer_id == '',
    then: () => yup.string().required("Password is required.").min(8, "Password length should be between 8 to 16 digits.").max(16, "Password length should be between 8 to 16 digits."),
  }),
  password_confirmation: yup.string().when("customer_id", {
    is: (customer_id) => !customer_id || customer_id == '',
    then: () => yup.string().required("Password confirmation is required.").oneOf([yup.ref("password"), null], "Passwords must match"),
  }),
  pincode: yup.string().required("Pincode is required.")
    .min(6, 'Pincode length should 6 digits only.')
    .max(6, 'Pincode length should 6 digits only.'),
  area: yup.object({
    id: yup.string().required("Area is required."),
    label: yup.string().required("Area is required."),
  }),
  tehsil: yup.string().required("Tehsil is required."),
  ward_no: yup.string().required("Ward number is required."),
  account_number: yup.string().test('is-aadhaar', 'Account number should be 12 or 17 digit.', (value) => {
    if (!value) return true; // Allow empty values
    return /^\d{12,17}$/.test(value); // Check if Aadhaar is 12 digits
  }),
  pancard_no: yup.string().test('is-aadhaar', 'Invalid pancard number.', (value) => {
    if (!value) return true; // Allow empty values
    return /^([A-Z]){5}([0-9]){4}([A-Z]){1}$/.test(value); // Check if Aadhaar is 12 digits
  }),
  aadhar_no: yup.string().test('is-aadhaar', 'Aadhar number should be 12 digit.', (value) => {
    if (!value) return true; // Allow empty values
    return /^[0-9]{12}$/.test(value); // Check if Aadhaar is 12 digits
  }),
  username: yup.string().required('User Name is required')
    .test("isValid", "This is a registered title. You can't use it.", function (value) {
      return isValidUsername(value)
    }),
})
