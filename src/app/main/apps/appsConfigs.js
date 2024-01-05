import ChatAppConfig from "./chat/ChatAppConfig";
import RoleConfig from "../role/roleConfigs";
import AdminUsersConfig from "../admin-users/adminUsersConfig";
import VendorConfig from "../vendors/vendorConfigs";
import CustomerConfig from "../customers/customerConfig";
import ManageCommissionConfig from "../manage-commission/manageCommissionConfig";
import AdvertisementConfig from "../advertisement/advertisementConfig";
import ReportedAdConfig from "../reported-ad/reportedAdConfig";
import AdHistoryConfig from "../ad-history/adHistoryConfig";
import CreateAdConfig from "../create-ad/createAdConfig";
import MetaCategoryConfig from "../meta-category/metaCategoryConfig";
import ManageCashbackConfig from "../manage-cashback/manageCashbackConfig";
import AdsDesignRequestConfig from "../ads-design-request/AdsDesignRequestConfig";
import AgentConfig from "../agent/agentConfig";
import AdReportConfig from "../ad-report/adReportConfig";
import MyEarningsConfig from "../my-earnings/myEarningsConfig";
import RequestedAdDesignConfig from "../requested-ad-design/requestedAdDesignConfig";
import CreateEmptyQRConfig from "../create-empty-qr/createEmptyQRConfig";
import SavingsConfig from "./savings/SavingsConfig";
import CashbackConfig from "./cashback/CashbackConfig";
import CommissionConfig from "./commission/CommissionConfig";
import ExpensesConfig from "./expenses/ExpensesConfig";
import PaymentConfig from "./payment/PaymentConfig";
import ActiveUserConfig from "./active-users/ActiveUserConfig";
import ManagePrintingConfig from "../manage-printing/managePrintingConfig";
import ManageConfigConfig from "../manage-config/manageConfigConfig";
import AccountingDashboardConfig from "../accounting-dashboard/accountingDashboardConfig";
import OpeningBalanceConfig from "../opening-blance/openingBalanceConfig";
import ProductCategoryConfig from "../products-category/productCategoryConfig";
import ProductsConfig from "../products/productsConfig";
import UnitsConfig from "../units/unitsConfig";
import TaxConfig from "../tax/taxConfig";
import MySupplierConfig from "../my-supplier/mySupplierConfig";
import MyCustomerConfigs from "../my-customer/myCustomerConfig";
import MyAssetsConfig from "../my-assets/myAssetsConfig";
import AllTransactionConfig from "../all-transactions/allTransactionConfig"
import FinancialStatementConfig from "../financial-statements/financialStatementConfig";
import CreditManagementConfig from "../credit-management/creditManagementConfig";
import ManageExpensesConfig from "../manage-expenses/manageExpensesConfig"
import PurchaseConfig from "../manage-purchase/purchaseConfig";
import PurchaseReturnConfig from "../purchase-return/purchaseReturnConfig";
import SaleReturnConfig from "../sale-return/saleReturnConfig";
import TotalSaleConfig from "../total-sale/totalSaleConfig";
import VendorToVendorSaleConfig from "../vendor-to-vendor-sale/vendorToVendorConfig";
import pollsReportConfig from "../polls-report/pollsReportConfig";
import ratingReviewConfig from "../rating-review/ratingReviewConfig";
import ServiceCategoryConfig from "../service-category/serviceCategoryConfig";
import ServicesConfig from "../services/servicesConfig";
import LiabilityManagementConfig from "../liability-management/liabilityManagementConfig";
import IncomeManagementConfig from "../income-management/incomeManagementConfig";
import CMSConfig from "./cms/CmsConfig";
import SignOutConfig from "../sign-out/SignOutConfig";
import WalletConfig from "../wallet/walletConfig";
import QuickSaleConfig from "../quick-sale/quickSaleConfig";

const appsConfigs = [
  VendorToVendorSaleConfig,
  TotalSaleConfig,
  SaleReturnConfig,
  QuickSaleConfig,
  PurchaseReturnConfig,
  PurchaseConfig,
  ManageExpensesConfig,
  CreditManagementConfig,
  FinancialStatementConfig,
  AllTransactionConfig,
  MyAssetsConfig,
  MyCustomerConfigs,
  MySupplierConfig,
  TaxConfig,
  UnitsConfig,
  ProductCategoryConfig,
  ProductsConfig,  
  OpeningBalanceConfig,
  AccountingDashboardConfig,
  ManageConfigConfig,
  ManagePrintingConfig,
  CreateEmptyQRConfig,
  RequestedAdDesignConfig,
  MyEarningsConfig,
  AdReportConfig,
  AgentConfig,
  AdsDesignRequestConfig,
  ManageCashbackConfig,
  MetaCategoryConfig,
  CreateAdConfig,
  AdHistoryConfig,
  ServiceCategoryConfig,
  ServicesConfig,
  LiabilityManagementConfig,
  IncomeManagementConfig,
  ReportedAdConfig,
  pollsReportConfig,
  ratingReviewConfig,
  AdvertisementConfig,
  ManageCommissionConfig,
  CustomerConfig,
  VendorConfig,
  AdminUsersConfig,
  RoleConfig,
  ChatAppConfig,
  SavingsConfig,
  CashbackConfig,
  CommissionConfig,
  ExpensesConfig,
  PaymentConfig,
  ActiveUserConfig,
  CMSConfig,
  SignOutConfig,
  WalletConfig
];

export default appsConfigs;
