import * as React from 'react';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import FuseSplashScreen from '@fuse/core/FuseSplashScreen';
import { showMessage } from 'app/store/fuse/messageSlice';
import { logoutUser, setUser } from 'app/store/userSlice';
import JwtService from '../services/jwtService';
import store from '../store';
import { submitSetState } from './store/loginSlice';
import queryBuilder from 'src/utils/queryBuilder';
import apiService from '../services/apiService/apiService';
import { setUserConfig } from 'app/store/userConfigSlice';
import { setPermissions, setPermissionsData } from './store/permissionSlice';
import { useSelector } from 'react-redux';
const AuthContext = React.createContext();

function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(undefined);
  const [waitAuthCheck, setWaitAuthCheck] = useState(true);
  const dispatch = useDispatch();

  const getUserConfig = () => {
    apiService.getUserConfig().then(res => {
      if (res?.code == 200) {
        dispatch(setUserConfig(res?.data))
      }
    }).catch(error => console.log('user config -> ', error))
  }

  useEffect(() => {
    new Promise((resolve) => {
      JwtService.on('onAutoLogin', () => {
        //  dispatch(showMessage({ message: 'Logged in with JWT', variant: 'success' }));
        /**
         * Sign in and retrieve user data from Api
         */
        JwtService.signInWithToken()
          .then((user) => {
            dispatch(setUser(user));
            let query = queryBuilder.createQuery('name', 'like', '', 100);
            dispatch(submitSetState(query));
            setWaitAuthCheck(false);
            setIsAuthenticated(true);
            dispatch(setPermissions(user?.permissions))
            // set user configs -->
            getUserConfig()
            resolve();
            //   dispatch(showMessage({ message: 'Logged in with JWT', variant: 'success' }));
          })
          .catch((error) => {
            dispatch(showMessage({ message: error.message }));
            resolve();
          });
      });
      JwtService.on('onLogin', (user) => {
        success(user, 'Signed in');
      });

      JwtService.on('onLogout', () => {
        success('Signed out successfully');

        dispatch(logoutUser());
      });

      JwtService.on('onAutoLogout', (message) => {
        pass(message);

        dispatch(logoutUser());
      });

      JwtService.on('onNoAccessToken', () => {
        pass();
      });
    });

    JwtService.init();

    function success(user, message) {
      if (message) {
        dispatch(showMessage({ message }));
      }

      Promise.all([
        dispatch(setUser(user)),
        // You can receive data in here before app initialization
      ]).then((values) => {
        setWaitAuthCheck(false);
        setIsAuthenticated(true);
      });
    }

    function pass(message) {
      if (message) {
        dispatch(showMessage({ message }));
      }

      setWaitAuthCheck(false);
      setIsAuthenticated(false);
    }
  }, []);

  return waitAuthCheck ? (
    <FuseSplashScreen />
  ) : (
    <AuthContext.Provider value={{ isAuthenticated }}>{children}</AuthContext.Provider>
  );
}

function useAuth() {
  const context = React.useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within a AuthProvider');
  }
  return context;
}

export { AuthProvider, useAuth };
