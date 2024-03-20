import { lazy } from 'react';
import Chat from './chat/Chat';
import ChatFirstScreen from './ChatFirstScreen';
import i18n from 'src/i18n'; 
import en from './i18n/en';
import hi from './i18n/hi';
import { authRoles } from 'src/app/auth';

i18n.addResourceBundle('en', 'chat', en);
i18n.addResourceBundle('tr', 'chat', hi);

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
      permission: 'sidebar_my_chats',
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
