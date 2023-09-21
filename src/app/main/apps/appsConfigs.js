import AcademyAppConfig from "./academy/AcademyAppConfig";
import CalendarAppConfig from "./calendar/CalendarAppConfig";
import ChatAppConfig from "./chat/ChatAppConfig";
import ContactsAppConfig from "./contacts/ContactsAppConfig";
import ECommerceAppConfig from "./e-commerce/ECommerceAppConfig";
import FileManagerAppConfig from "./file-manager/FileManagerAppConfig";
import MailboxAppConfig from "./mailbox/MailboxAppConfig";
import NotesAppConfig from "./notes/NotesAppConfig";
import ScrumboardAppConfig from "./scrumboard/ScrumboardAppConfig";
import TasksAppConfig from "./tasks/TasksAppConfig";
import HelpCenterAppConfig from "./help-center/HelpCenterAppConfig";
import ProfileAppConfig from "./profile/profileAppConfig";
import UserAppConfig from "./user/UserAppConfig";
import RoleConfig from "../role/roleConfigs";
import AdminUsersConfig from "../admin-users/adminUsersConfig";
import VendorConfig from "../vendors/vendorConfigs";
import CustomerConfig from "../customers/customerConfig";
import ManageCommissionConfig from "../manage-commission/manageCommissionConfig";
import AdvertisementConfig from "../advertisement/advertisementConfig";
import ReportedAdConfig from "../reported-ad/reportedAdConfig";
import StoppedAdConfig from "../stopped-ad/stoppedAdConfig";
import HideReviewConfig from "../hide-review/hideReviewConfig";
import AdHistoryConfig from "../ad-history/adHistoryConfig";
import PausedAdConfig from "../paused-ad/pausedAdConfig";
import CreateAdConfig from "../create-ad/createAdConfig";
import ManagePrintingConfig from "../manage-printing/managePrintingConfig";
import MetaCategoryConfig from "../meta-category/metaCategoryConfig";
import ManageCashbackConfig from "../manage-cashback/manageCashbackConfig";
import PrintingRequestConfig from "../printing-request/printingRequestConfig";
import AdsDesignRequestConfig from "../ads-design-request/AdsDesignRequestConfig";
import DraftAdsConfig from "../draft-ads/draftAdsConfig";
import AgentConfig from "../agent/agentConfig";
import AdReportConfig from "../ad-report/adReportConfig";
import MyEarningsConfig from "../my-earnings/myEarningsConfig";
import RequestedAdDesignConfig from "../requested-ad-design/requestedAdDesignConfig";
import CreateEmptyQRConfig from "../create-empty-qr/createEmptyQRConfig";

const appsConfigs = [
  CreateEmptyQRConfig,
  RequestedAdDesignConfig,
  MyEarningsConfig,
  AdReportConfig,
  AgentConfig,
  DraftAdsConfig,
  AdsDesignRequestConfig,
  PrintingRequestConfig,
  ManageCashbackConfig,
  MetaCategoryConfig,
  ManagePrintingConfig,
  CreateAdConfig,
  PausedAdConfig,
  AdHistoryConfig,
  HideReviewConfig,
  StoppedAdConfig,
  ReportedAdConfig,
  AdvertisementConfig,
  ManageCommissionConfig,
  CustomerConfig,
  VendorConfig,
  AdminUsersConfig,
  RoleConfig,
  MailboxAppConfig,
  FileManagerAppConfig,
  ContactsAppConfig,
  CalendarAppConfig,
  ChatAppConfig,
  ECommerceAppConfig,
  ScrumboardAppConfig,
  AcademyAppConfig,
  NotesAppConfig,
  TasksAppConfig,
  HelpCenterAppConfig,
  ProfileAppConfig,
  UserAppConfig,
];

export default appsConfigs;
