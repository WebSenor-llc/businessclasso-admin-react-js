import { lazy } from 'react';

const UserApp = lazy(() => import('./user/UserList'));

const UserAppConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  routes: [
    {
      path: 'apps/user',
      element: <UserApp />,
    },
  ],
};

export default UserAppConfig;
