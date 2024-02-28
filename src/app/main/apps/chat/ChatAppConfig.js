import { lazy } from 'react';
import Chat from './chat/Chat';
import ChatFirstScreen from './ChatFirstScreen';
import en from './i18n/en';
import hi from './i18n/hi';
import i18next from 'i18next';
import { authRoles } from 'src/app/auth';

i18next.addResourceBundle('en', 'chat', en);
i18next.addResourceBundle('hi', 'chat', hi);

const ChatApp = lazy(() => import('./ChatApp'));

const ChatAppConfig = {
  settings: {
    layout: {
      config: {},
    },
  },
  auth: authRoles.admin,
  routes: [
    {
      permission: '',
      path: 'apps/chat',
      element: <ChatApp />,
      children: [
        {
          permission: '',
          path: '',
          element: <ChatFirstScreen />,
        },
        {
          permission: '',
          path: ':id',
          element: <Chat />,
        },
      ],
    },
  ],
};

export default ChatAppConfig;
