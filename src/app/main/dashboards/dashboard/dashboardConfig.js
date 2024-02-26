import { lazy } from 'react';
import CustomerDashboard from './Customer/CustomerDashboard';
import VendorDashboard from './Vendor/VendorDashboard';
import BalanceDashboard from './Balance/BalanceDashboard';
import SavingsDashboard from './Savings/SavingsDashboard';
import WalletDashboard from './Wallet/WalletDashboard';
import AccountingDashboard from './Accounting/AccountingDashboard';
import CashBackDashboard from './CashBack/CashBackDashboard';
import RefundsDashboard from './Refund/RefundsDashboard';
import PrintingDashboard from './printing/PrintingDashboard';
import en from './i18n/en';
import hi from "./i18n/hi"
import i18next from 'i18next';
import { authRoles } from 'src/app/auth';

i18next.addResourceBundle('en', 'dashboard', en);
i18next.addResourceBundle('tr', 'dashboard', hi);

const DashboardApp = lazy(() => import('./data/Dashboard'));

const DashboardConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.admin,
  routes: [
    {
      permission: '',
      path: '/',
      element: <DashboardApp />,
    },
    {
      permission: '',
      path: '/apps/customer/dashboard',
      element: <CustomerDashboard />,
    },
    {
      permission: '',
      path: '/apps/seller/dashboard',
      element: <VendorDashboard />,
    },
    {
      permission: '',
      path: '/apps/balance/dashboard',
      element: <BalanceDashboard />,
    },
    {
      permission: '',
      path: '/apps/savings/dashboard',
      element: <SavingsDashboard />,
    },
    {
      permission: '',
      path: '/apps/wallet/dashboard',
      element: <WalletDashboard />,
    },
    {
      permission: '',
      path: '/apps/accounting/dashboard',
      element: <AccountingDashboard />,
    },
    {
      permission: '',
      path: '/apps/cash-back/dashboard',
      element: <CashBackDashboard />,
    },
    {
      permission: '',
      path: '/apps/refund/dashboard',
      element: <RefundsDashboard />,
    },
    {
      permission: '',
      path:'/apps/printing-dashboard',
      element:<PrintingDashboard/>
    }
  ],
};

export default DashboardConfig;
