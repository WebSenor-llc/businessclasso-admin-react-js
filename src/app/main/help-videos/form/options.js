import * as yup from "yup";

export const defaultValues = {
  description: "",
  video_link: "",
  module_name: { id: "", label: "" },
  status: { id: "Active", label: "Active" },
};

const youtubeLinkRegex =
  /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.?be)\/.+$/;

export const schema = yup.object().shape({
  description: yup.string().required("Description is required."),
  video_link: yup
    .string()
    .required("Video Link is required.")
    .matches(youtubeLinkRegex, "Please enter a valid YouTube link."),
  module_name: yup.object().shape({
    id: yup.string().required("Please select module."),
    label: yup.string().required("Please select module."),
  }),
});

export const module_options = [
  {
    id: "product_service_creation",
    label: "Product / Service Creation",
  },
  {
    id: "purchase",
    label: "Purchase",
  },
  {
    id: "accounting_sell",
    label: "Accounting Sell",
  },
  {
    id: "quick_sell",
    label: "Quick Sell",
  },
];

export const status_options = [
  {
    id: "Active",
    label: "Active",
  },
  {
    id: "Inactive",
    label: "Inactive",
  },
];
