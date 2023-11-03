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
import tr from './i18n/tr';
import i18next from 'i18next';
i18next.addResourceBundle('en', 'dashboard', en);
i18next.addResourceBundle('tr', 'dashboard', tr);
const DashboardApp = lazy(() => import('./data/Dashboard'));


const DashboardConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  routes: [
    {
      path: '/',
      element: <DashboardApp />,
    },
    {
      path: '/apps/customer/dashboard',
      element: <CustomerDashboard />,
    },
    {
      path: '/apps/seller/dashboard',
      element: <VendorDashboard />,
    },
    {
      path: '/apps/balance/dashboard',
      element: <BalanceDashboard />,
    },
    {
      path: '/apps/savings/dashboard',
      element: <SavingsDashboard />,
    },
    {
      path: '/apps/wallet/dashboard',
      element: <WalletDashboard />,
    },
    {
      path: '/apps/accounting/dashboard',
      element: <AccountingDashboard />,
    },
    {
      path: '/apps/cash-back/dashboard',
      element: <CashBackDashboard />,
    },
    {
      path: '/apps/refund/dashboard',
      element: <RefundsDashboard />,
    },
    {
      path:'/apps/printing-dashboard',
      element:<PrintingDashboard/>
    }
  ],
};

export default DashboardConfig;
