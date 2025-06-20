import FuseUtils from "@fuse/utils/FuseUtils";
import axios from "axios";
import jwtDecode from "jwt-decode";
import jwtServiceConfig from "./jwtServiceConfig";
import http from "src/utils/http";
import AppConfig from "src/utils/appConfig";
import { setPermissionsData } from "src/app/auth/store/permissionSlice";
// import store from "app/store";

/* eslint-disable camelcase */

class JwtService extends FuseUtils.EventEmitter {
  init() {
    this.setInterceptors();
    this.handleAuthentication();
  }

  setInterceptors = () => {
    axios.interceptors.response.use(
      (response) => {
        return response;
      },
      (err) => {
        return new Promise((resolve, reject) => {
          if (
            err.response.status === 401 &&
            err.config &&
            !err.config.__isRetryRequest
          ) {
            // if you ever get an unauthorized response, logout the user
            this.emit("onAutoLogout", "Invalid access_token");
            this.setSession(null);
          }
          throw err;
        });
      }
    );
  };

  setInterseptorRequest = () => {
    axios.interceptors.request.use((req) => {
      let accessToken = this.getAccessToken();
      //req.headers.authorization = 'my secret token';
      req.baseURL = AppConfig.apiUrl;
      req.headers.accept = "application/json";
      req.headers["Content-Type"] = "application/json";
      // req.headers.authorization = accessToken ? 'Bearer ' + accessToken : 'Bearer ';
      // req.headers.Authorization = accessToken ? 'Bearer ' + accessToken : 'Bearer ';

      return req;
    });
  };

  handleAuthentication = () => {
    const access_token = this.getAccessToken();
    if (access_token === "null") {
      this.emit("onAutoLogout", "access_token expired");
      return;
    }
    if (!access_token) {
      this.emit("onNoAccessToken");
      return;
    }
    if (this.isAuthTokenValid(access_token)) {
      this.setSession(access_token);
      this.emit("onAutoLogin", true);
    } else {
      this.setSession(null);
      this.emit("onAutoLogout", "access_token expired");
    }
  };

  createUser = (data) => {
    return new Promise((resolve, reject) => {
      http.post(jwtServiceConfig.signUp, data).then((response) => {
        if (response.data.user) {
          this.setSession(response.data.access_token);
          resolve(response.data.user);
          this.emit("onLogin", response.data.user);
        } else {
          reject(response.data.error);
        }
      });
    });
  };

  signInWithEmailAndPassword = (username, email, password, device_code) => {
    this.setInterseptorRequest();
    return new Promise((resolve, reject) => {
      const isSuperAdmin = location.pathname.includes("super-admin");

      let formData = new FormData();
      formData.append("username", username);
      formData.append("email", email);
      formData.append("password", password);
      if (isSuperAdmin) {
        formData.append("device_code", device_code);
      }
      formData.append("login_type", isSuperAdmin ? "super-admin" : "admin");
      http.post("login", formData).then((response) => {
        if (response.data?.status === 200) {
          // this.setSession(response.data.token);
          // let user = {
          //   role: [response?.data?.user?.roles[0]?.name],
          //   data: {
          //     redirectUrl: "/",
          //     displayName: response?.data?.user?.name,
          //     photoURL: response?.data?.user?.profile_image,
          //     email: response?.data?.user?.email,
          //     id: response?.data?.user?.id,
          //     mobile: response?.data?.user?.mobile ?? "",
          //     shortcuts: [],
          //     wallet_balance: response?.data.user?.wallet_balance,
          //   },
          // };
          // localStorage.setItem(
          //   AppConfig.userUuid,
          //   response?.data?.user?.uuid
          // )
          // localStorage.setItem(
          //   AppConfig.localRoleKey,
          //   response?.data.user?.roles[0]?.name
          // );
          // localStorage.setItem(
          //   AppConfig.localUserIdkey,
          //   response?.data?.user?.id
          // );
          // response.data["user"] = user;
          // window.location.reload();
          resolve(response?.data);
        } else if (
          response?.data?.status === 404 ||
          response?.data?.status === 401
        ) {
          reject(response?.data);
        } else {
          reject(response)
          // store.dispatch(
          //   showMessage({ message: response.message, variant: "error" })
          // );
          // reject(new Error(response.errors));
        }
      });
    });
  };

  signInWithToken = (themeData) => {
    this.setInterseptorRequest();
    return new Promise((resolve, reject) => {
      axios
        .get("access-token", { theme_setting: themeData })
        .then((response) => {
          if (response.data) {
            this.setSession(response.data.access_token);
            // let _shortcuts = response.data?.user?.theme_shortcut;
            // store.dispatch(setPermissionsData(response.data?.user?.role?.permissions));
            let user = {
              role: [response?.data?.user?.roles[0].name],
              data: {
                redirectUrl: "/",
                displayName: response.data.user.name,
                photoURL: response.data.user.profile_src,
                email: response.data.user.email,
                id: response.data.user.id,
                mobile: response.data?.user?.mobile ?? "",
                selected_store: response.data?.user?.selected_store,
              },
              theme_setting: response.data?.user?.theme_setting,
              wallet_balance: response?.data.user?.wallet_balance,
              permissions: response?.data?.user?.role?.permissions,
            };
            localStorage.setItem(
              AppConfig.localRoleKey,
              response?.data?.user?.roles[0].name
            );

            localStorage.setItem(
              AppConfig.localUserIdkey,
              response.data.user.id
            );

            response.data["user"] = user;
            resolve(user);
          } else {
            showMessage({
              message: "Failed to login with token.",
              variant: "error",
            });
            this.logout();
            // this.removeUserData();
            reject(new Error("Failed to login with token."));

            // commonUtils.redirectionPage(`${process.env.PUBLIC_URL}/logout`);
          }
        })
        .catch((error) => {
          reject(
            new Error("You don't have permission to access this website.")
          );

          this.logout();
          // this.removeUserData();

          // commonUtils.redirectionPage(`${process.env.PUBLIC_URL}/logout`);

          //
        });
    });
  };

  updateUserData = (user) => {
    return axios.post(jwtServiceConfig.updateUser, {
      user,
    });
  };

  setSession = (access_token) => {
    if (access_token) {
      localStorage.setItem(AppConfig.localAppKey, access_token);
      localStorage.setItem(AppConfig.localDomainName, "");
      axios.defaults.headers.common.Authorization = `Bearer ${access_token}`;
    } else {
      localStorage.removeItem(AppConfig.localAppKey);
      delete axios.defaults.headers.common.Authorization;
    }
  };

  logout = () => {
    this.setSession(null);
    this.emit("onLogout", "Logged out");
    localStorage.clear();
  };

  isAuthTokenValid = (access_token) => {
    if (!access_token) {
      return false;
    }
    return true;
  };

  getAccessToken = () => {
    return window.localStorage.getItem("access_token");
  };
}

const instance = new JwtService();

export default instance;
