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
    id: "signup_up_partner",
    label: "Sign up Partner",
  },
  {
    id: "product_service",
    label: "Product/ Service",
  },
  {
    id: "opening_balance",
    label: "Opening Balance",
  },
  {
    id: "purchase",
    label: "Purchase",
  },
  {
    id: "sale",
    label: "Sale",
  },
  {
    id: "ad_publish",
    label: "Ad Publish",
  },
  {
    id: "view_ad",
    label: "View Ad",
  },
  {
    id: "today_meeting",
    label: "Today Meeting",
  },
  {
    id: "expense_income_management",
    label: "Expense and Income Management",
  },
  {
    id: "my_orders_invoices",
    label: "My Orders & Invoices",
  },
  {
    id: "my_supplier",
    label: "My Supplier",
  },
  {
    id: "my_customer",
    label: "My Customer",
  },
  {
    id: "ad_design",
    label: "Ad design",
  },
  {
    id: "business_profile_kyc",
    label: "Business profile and KYC",
  },
  {
    id: "chats",
    label: "Chats",
  },
  {
    id: "purchase_sell_credit",
    label: "Purchase and Sell credit",
  },
  {
    id: "stock_transfer",
    label: "Stock Transfer",
  },
  {
    id: "assets_liabilities_capital",
    label: "Assets, Liabilities and Capital Management",
  },
  {
    id: "profit_loss_balance_sheet",
    label: "Profit & Loss and Balance Sheet",
  },
  {
    id: "wallet_management",
    label: "Wallet Management",
  },
  {
    id: "security_settings",
    label: "Security settings",
  },
  {
    id: "sign_up_customer",
    label: "Sign up Customer",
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
