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
    label: "Purchase and Sale credit",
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
  { id: "sale_without_purchase", label: "Sale Without Purchase Management" },
  { id: "data_import_export", label: "Data Import & Export Management" },
  { id: "global_data", label: "Global Data Management" },
  { id: "cashback_management", label: "Cashback Management" },
  { id: "app_management", label: "App Management" },
  { id: "qr_code_flow", label: "QR Code Flow" },
  {
    id: "trending_expire_alert_stock",
    label: "Trending, Expire Products & Alert Stock Management",
  },
  { id: "your_suggestions", label: "Your Suggestions" },
  { id: "refer_earn", label: "Refer & Earn Regular Income" },
  { id: "purchase_order_enquiry", label: "Purchase Order/Enquiry Management" },
  { id: "quotation_management", label: "Quotation Management" },
  { id: "generate_print_barcode", label: "Generate & Print Barcode" },
  {
    id: "digital_screen_partner_income",
    label: "Digital Screen Partner & Income Scope",
  },
  { id: "how_classo_helps", label: "How Business Classo Helps Your Business" },
  {
    id: "company_support_store_support",
    label: "Company Support and Store Management Support By Business Classo",
  },
  { id: "future_business_classo", label: "Future & Business Classo" },
  { id: "magic_box_uses", label: "What is Magic Box and Uses" },
  { id: "profile_completion", label: "Profile Completion" },
  { id: "earn_through_advertisements", label: "Earn Through Advertisements" },
  { id: "create_contant_and_earn", label: "Create Content and Earn" },
  {
    id: "buy_products_services_get_cashback",
    label: "Buy Products/Services & Get Cashback",
  },
  {
    id: "why_only_business_classo_for_shopping_everything",
    label: "Why Only Business Classo for Shopping Everything",
  },
  { id: "manage_expense_category_wise", label: "Manage Expense Category Wise" },
  { id: "how_to_shop_online_offline", label: "How to Shop Online/Offline" },
  { id: "review_management", label: "Review Management" },
  {
    id: "due_bill_invoice_payment_management",
    label: "Due Bill/Invoice Payment Management",
  },
  { id: "enquiry_management", label: "Enquiry Management" },
  { id: "todays_meeting_management", label: "Today's Meeting Management" },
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
