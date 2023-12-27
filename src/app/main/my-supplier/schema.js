import * as yup from "yup";

export const schema = yup.object().shape({
    is_gst_required: yup.boolean(),
    name: yup.string().required("Name is required."),
    // email: yup.string().required("Email is required."),
    city: yup.string().required("City is required."),
    state: yup.string().required("State is required."),
    pincode: yup.string().required("Pincode is required.")
        .min(6, "Pincode length should be 6 digits only.")
        .max(6, "Pincode length should be 6 digits only."),
    phone: yup.string()
        .required("Phone is required.")
        .min(10, "Phone number should not be less than 10.")
        .max(10, "Phone number should not be greater than 10.")
});