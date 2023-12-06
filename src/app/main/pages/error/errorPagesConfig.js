import { lazy } from 'react';
import { Navigate } from 'react-router-dom';
import { authRoles } from 'src/app/auth';

const Error404Page = lazy(() => import('./Error404Page'));
const Error500Page = lazy(() => import('./Error500Page'));

const errorPagesConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.admin,
  routes: [
    {
      permission: '',
      path: 'pages/error',
      children: [
        {
          permission: '',
          path: '',
          element: <Navigate to="404" />,
        },
        {
          permission: '',
          path: '404',
          element: <Error404Page />,
        },
        {
          permission: '',
          path: '500',
          element: <Error500Page />,
        },
      ],
    },
  ],
};

export default errorPagesConfig;
