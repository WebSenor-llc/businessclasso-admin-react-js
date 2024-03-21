import BrowserRouter from '@fuse/core/BrowserRouter';
import FuseLayout from '@fuse/core/FuseLayout';
import FuseTheme from '@fuse/core/FuseTheme';
import { SnackbarProvider } from 'notistack';
import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment'
import { useSelector } from 'react-redux';
import rtlPlugin from 'stylis-plugin-rtl';
import createCache from '@emotion/cache';
import { CacheProvider } from '@emotion/react';
import { selectCurrentLanguageDirection } from 'app/store/i18nSlice';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { selectUser } from 'app/store/userSlice';
import themeLayouts from 'app/theme-layouts/themeLayouts';
import { selectMainTheme } from 'app/store/fuse/settingsSlice';
import FuseAuthorization from '@fuse/core/FuseAuthorization';
import settingsConfig from 'app/configs/settingsConfig';
import withAppProviders from './withAppProviders';
import { AuthProvider } from './auth/AuthContext';
import PaymentMessageModal from './common/payment-message-modal/PaymentMessageModal';
import AppConfig from 'src/utils/appConfig';
import { useEffect } from 'react';
import { getToken, onMessage } from 'firebase/messaging';
import { messaging } from 'src/utils/firebase';
import apiService from './services/apiService/apiService';
import store from './store';
import { setNotificationData, setShowNotification } from './store/notificationSlice';
import ForegroundNotification from './ForegroundNotification';

// import axios from 'axios';
/**
 * Axios HTTP Request defaults
 */
// axios.defaults.baseURL = "";
// axios.defaults.headers.common['Access-Control-Allow-Origin'] = '*';
// axios.defaults.headers.common['Content-Type'] = 'application/x-www-form-urlencoded';

const emotionCacheOptions = {
  rtl: {
    key: 'muirtl',
    stylisPlugins: [rtlPlugin],
    insertionPoint: document.getElementById('emotion-insertion-point'),
  },
  ltr: {
    key: 'muiltr',
    stylisPlugins: [],
    insertionPoint: document.getElementById('emotion-insertion-point'),
  },
};

const App = () => {
  const user = useSelector(selectUser);
  const mainTheme = useSelector(selectMainTheme);
  const langDirection = useSelector(selectCurrentLanguageDirection);
  const userConfig = useSelector(({ userConfig }) => userConfig?.data)
  const accessToken = localStorage.getItem(AppConfig.localAppKey)

  function handleSubscribeTopic(token) {
    const topic1 = `${userConfig?.mode}_user_id_${user?.data?.id}`
    const _payload = new FormData()
    _payload.append("topic[0]", topic1)
    _payload.append("token", token)
    apiService.notificationSubscribe(_payload).then(res => {
    }).catch(error => console.log(error))
  }

  const generateNotificationToken = async () => {
    const permission = await Notification.requestPermission()
    if (permission == "granted") {
      const token = await getToken(messaging, {
        vapidKey: AppConfig.firebasePublicKey
      })

      if (userConfig?.mode) {
        handleSubscribeTopic(token)
      }

      onMessage(messaging, function (payload) {
        const notification = {
          title: payload?.notification?.title,
          message: payload?.notification?.body,
          action: payload?.data?.action1
        }
        store.dispatch(setNotificationData(notification))
        store.dispatch(setShowNotification(true))
      })

      localStorage.setItem("FcmToken", token)
    }
  }

  useEffect(() => {
    if (accessToken) {
      generateNotificationToken()
    }
  }, [userConfig])

  return (
    <CacheProvider value={createCache(emotionCacheOptions[langDirection])}>
      <LocalizationProvider dateAdapter={AdapterMoment}>
        <FuseTheme theme={mainTheme} direction={langDirection}>
          <AuthProvider>
            <BrowserRouter>
              <FuseAuthorization
                userRole={user.role}
                loginRedirectUrl={settingsConfig.loginRedirectUrl}
              >
                <SnackbarProvider
                  maxSnack={5}
                  anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'right',
                  }}
                  classes={{
                    containerRoot: 'bottom-0 right-0 mb-52 md:mb-68 mr-8 lg:mr-80 z-99',
                  }}
                >
                  <PaymentMessageModal />
                  <ForegroundNotification />
                  <FuseLayout layouts={themeLayouts} />
                </SnackbarProvider>
              </FuseAuthorization>
            </BrowserRouter>
          </AuthProvider>
        </FuseTheme>
      </LocalizationProvider>
    </CacheProvider>
  );
};

export default withAppProviders(App)();
