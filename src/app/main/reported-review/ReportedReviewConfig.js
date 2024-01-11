import i18next from 'i18next';
import { authRoles } from "src/app/auth";
import en from './i18n/en';
import tr from './i18n/tr';
import ReportedReviewList from "./list/ReportedReviewList";
i18next.addResourceBundle('en', 'reported-review', en);
i18next.addResourceBundle('tr', 'reported-review', tr);
const ReportedReviewConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.admin,
  routes: [
    {
      permission: '',
      path: "/apps/reported-review/list",
      element: <ReportedReviewList />,
    },
  ],
};

export default ReportedReviewConfig;
