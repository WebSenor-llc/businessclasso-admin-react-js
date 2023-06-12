import { authRoles } from 'app/auth';
import i18next from 'i18next';
import React from 'react';
import ar from './i18n/ar';
import en from './i18n/en';
import tr from './i18n/tr';

i18next.addResourceBundle('en', 'customerPage', en);
i18next.addResourceBundle('tr', 'customerPage', tr);
i18next.addResourceBundle('ar', 'customerPage', ar);

const CompanyConfig = {
  settings: {
    layout: {
      config: {}
    }
  },
  auth: authRoles.admin,
  routes: [
    {
      path: '/apps/company/company-details',
      exact: true,
      permission: 'admin_report_sale_read',
      component: React.lazy(() => import('./list/CompanyList'))
    },
    {
      path: '/apps/company/add-company-form',
      exact: true,
      permission: 'admin_report_remaining_cheque_read',
      component: React.lazy(() => import('./form/CompanyForm'))
    },
    {
      path: '/apps/company/add-company-form/:company_id',
      exact: true,
      permission: 'admin_report_remaining_cheque_read',
      component: React.lazy(() => import('./form/CompanyForm'))
    },
    {
      path: '/apps/company/payment/method',
      exact: true,
      permission: 'admin_report_sale_read',
      component: React.lazy(() => import('./list/CompanyPayment'))
    }
  ]
};

export default CompanyConfig;
