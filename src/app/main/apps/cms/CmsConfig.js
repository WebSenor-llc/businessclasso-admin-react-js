import React from 'react';
import en from './i18n/en';
import tr from './i18n/tr';
import i18next from 'i18next';
import { authRoles } from 'src/app/auth';
import CMSList from './CMSList';
import CMSForm from './CMSForm';
i18next.addResourceBundle('en', 'commission', en);
i18next.addResourceBundle('tr', 'commission', tr);
const CMSConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.admin,
  routes: [
    {
      permission: '',
      path: '/apps/cms',
      element: <CMSList />,
    },
    {
      permission:"",
      path:"/apps/cms/:id",
      element:<CMSForm/>
    }
  ],
};

export default CMSConfig;
