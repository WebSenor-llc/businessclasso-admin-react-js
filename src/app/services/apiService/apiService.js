import FuseUtils from "@fuse/utils/FuseUtils";
import store from "app/store";
import { showMessage } from "app/store/fuse/messageSlice";
import axios from "axios";
import { withRouter } from "react-router";
import AppConfig from "../../../utils/appConfig";
import http from "../../../utils/http";
/* eslint-disable camelcase */

class ApiService extends FuseUtils.EventEmitter {
  init() {
    this.setInterceptors();
    this.handleAuthentication();
  }

  handleAuthentication = () => {
    const access_token = this.getAccessToken();
    console.log(access_token, "isthere?");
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

  setInterseptorRequest = () => {
    axios.interceptors.request.use((req) => {
      let accessToken = this.getAccessToken();
      //req.headers.authorization = 'my secret token';
      req.baseURL = AppConfig.apiUrl;
      req.headers.accept = "application/json";
      req.headers["Content-Type"] = "application/json";
      req.headers.authorization = accessToken
        ? "Bearer " + accessToken
        : "Bearer ";
      req.headers.Authorization = accessToken
        ? "Bearer " + accessToken
        : "Bearer ";
      return req;
    });
  };

  setInterceptors = () => {
    axios.interceptors.response.use(
      (response) => {
        return response;
      },
      (err) => {
        return new Promise((resolve, reject) => {
          if (
            (err.response.code === 200) === 401 &&
            err.config &&
            !err.config.__isRetryRequest
          ) {
            // if you ever get an unauthorized response, logout the user
            this.emit("onAutoLogout", "Invalid access_token");
            this.setSession(null);
            // JwtService.removeUserData();
          }
          throw err;
        });
      },
    );
  };

  getDashboard = () => {
    return new Promise((resolve, reject) => {
      http.get("home").then((response) => {
        if (response.code === 200) {
          resolve(response);
          // store.dispatch(showMessage({ message: 'Successfully Retrived', variant: 'success' }));
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };

  getCMSById = (id) => {
    return new Promise((resolve, reject) => {
      http.get("cms/" + id).then((response) => {
        if (response.code === 200) {
          resolve(response);
          // store.dispatch(showMessage({ message: 'Successfully Retrived', variant: 'success' }));
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };

  updateCMSById = (data, id) => {
    return new Promise((resolve, reject) => {
      http.post("cms/" + id, data).then((response) => {
        if (response.code === 200) {
          resolve(response);
          // store.dispatch(showMessage({ message: 'Successfully Retrived', variant: 'success' }));
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };

  getProjects = (resource, query, resourceId) => {
    return new Promise((resolve, reject) => {
      http
        .get(resourceId ? resource + "/" + resourceId : resource, query)
        .then((response) => {
          if (response.code === 200) {
            resolve(response.data);
          } else if (response.code === 504) {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        });
    });
  };

  getCommissionData = () => {
    return new Promise((resolve, reject) => {
      http.get("master-commission").then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };
  getCashbackData = () => {
    return new Promise((resolve, reject) => {
      http.get("cashback").then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };
  getEnachDetails = (id) => {
    return new Promise((resolve, reject) => {
      http.post("enach-registration-status/" + id).then((response) => {
        if (response.code === 200) {
          resolve(response);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };

  uploadExcelData = (data) => {
    return new Promise((resolve, reject) => {
      http.post("meta-category", data).then((response) => {
        if (response.code === 200) {
          resolve(response);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };
  addBannerData = (data) => {
    return new Promise((resolve, reject) => {
      http.post("banner-layout-create", data).then((response) => {
        if (response) {
          resolve(response);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };

  updateBanner = (data) => {
    return new Promise((resolve, reject) => {
      http.post("update-banner", data).then((response) => {
        if (response.code === 200) {
          resolve(response);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };
  addCompany = (data) => {
    return new Promise((resolve, reject) => {
      http.post("company", data).then((response) => {
        if (response.code === 200) {
          resolve(response);
          console.log(data);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };
  paymentGateway = (data) => {
    return new Promise((resolve, reject) => {
      http.post("payment-gateway", data).then((response) => {
        if (response.code === 200) {
          resolve(response);
          console.log(response, "payment");
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };

  getCompany = (id) => {
    return new Promise((resolve, reject) => {
      http.get("company/" + id).then((response) => {
        if (response.code === 200) {
          resolve(response);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };
  getCompanyList = () => {
    return new Promise((resolve, reject) => {
      http.get("company").then((response) => {
        if (response.code === 200) {
          resolve(response);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };
  updateCompany = (id, data) => {
    return new Promise((resolve, reject) => {
      http.post("company/" + id, data).then((response) => {
        if (response.code === 200) {
          resolve(response);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };

  addPaymentGateway = (data) => {
    return new Promise((resolve, reject) => {
      http.post("payment-gateway", data).then((response) => {
        if (response) {
          resolve(response);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };
  updatePaymentGateway = (id, data) => {
    return new Promise((resolve, reject) => {
      http.post("payment-gateway/" + id, data).then((response) => {
        if (response) {
          resolve(response);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };
  getPaymentGateway = (id) => {
    return new Promise((resolve, reject) => {
      http.get("payment-gateway/" + id).then((response) => {
        if (response.code === 200) {
          resolve(response);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };

  settleLiability = (form) => {
    return new Promise((resolve, reject) => {
      http.post("settled-liability", form).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  getPurchaseReturnItems = (id) => {
    return new Promise((resolve, reject) => {
      http.get("purchase-return-list?purchase_id=" + id).then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  getSaleReturnItems = (id) => {
    return new Promise((resolve, reject) => {
      http.get("sale-return-list?sale_id=" + id).then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  createLiability = (form) => {
    return new Promise((resolve, reject) => {
      http.post("liability", form).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  settleAssets = (form) => {
    return new Promise((resolve, reject) => {
      http.post("settled-assets", form).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  getState = (query) => {
    return new Promise((resolve, reject) => {
      http.get(`state`, query).then((response) => {
        if (response.code === 200) {
          resolve(response);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };

  getActivities = () => {
    return new Promise((resolve, reject) => {
      http.get("activities").then((response) => {
        if (response.code === 200) {
          resolve(response);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };
  getCity = (query) => {
    return new Promise((resolve, reject) => {
      axios
        .get("https://business-class.servepratham.com/api/city/" + query)
        .then((response) => {
          if (response.data) {
            resolve(response.data.data);
          } else {
            reject(response);
          }
        });
    });
  };

  getDashboardStatistics = () => {
    return new Promise((resolve, reject) => {
      http.get(`dashboard`).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  getAllUser = () => {
    return new Promise((resolve, reject) => {
      http.get("admin-user").then((response) => {
        if (response.code === 200) {
          resolve(response);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };

  addAdminUser = (form) => {
    return new Promise((resolve, reject) => {
      http.post("admin-user", form).then((response) => {
        resolve(response);
        if (response.code == 201) {
          store.dispatch(
            showMessage({
              message: "User Created Successfully",
              variant: "success",
            }),
          );
        } else if (response.code == 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };

  getAdminUserByID = (id) => {
    return new Promise((resolve, reject) => {
      http.get("admin-user/" + id).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };

  getDigitalScreensByAddressId = (query) => {
    return new Promise((resolve, reject) => {
      http.get(`digital-screen?${query}`).then((response) => {
        if (response.code === 200) {
          resolve(response?.data);
        } else {
          store.dispatch(
            showMessage({ message: response?.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  updateAdminUser = (id, form) => {
    return new Promise((resolve, reject) => {
      http.post("admin-user/" + id, form).then((response) => {
        if (response) {
          resolve(response);
          if (response.code === 200) {
            store.dispatch(
              showMessage({
                message: "User Updated Successfully",
                variant: "success",
              }),
            );
          } else if (response.code === 504) {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
          }
        } else {
          reject(response);
        }
      });
    });
  };

  getAdminProfile = () => {
    return new Promise((resolve, reject) => {
      http.get("profile").then((response) => {
        if (response.code === 200) {
          resolve(response);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };

  getAllRoles = () => {
    return new Promise((resolve, reject) => {
      http.get("role?is_admin=" + 1).then((response) => {
        if (response.code === 200) {
          resolve(response);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };

  getRolesForAdmin = () => {
    return new Promise((resolve, reject) => {
      http.get("role?is_admin=" + 1).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };

  addRoles = (form) => {
    return new Promise((resolve, reject) => {
      http.post("role", form).then((response) => {
        if (response) {
          resolve(response);
          if (response.code === 201) {
            store.dispatch(
              showMessage({
                message: "Role Created Successfully",
                variant: "success",
              }),
            );
          } else if (response.code === 504) {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
          } else {
            // store.dispatch(
            //   showMessage({ message: response.message, variant: "error" })
            // );
          }
        } else {
          reject(response);
        }
      });
    });
  };

  getRoleByID = (id) => {
    return new Promise((resolve, reject) => {
      http.get("role/" + id).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };

  updateRoles = (id, form) => {
    return new Promise((resolve, reject) => {
      http.post("role/" + id, form).then((response) => {
        if (response) {
          resolve(response);
          if (response.code === 200) {
            store.dispatch(
              showMessage({
                message: "Role Updated Successfully",
                variant: "success",
              }),
            );
          } else if (response.code === 504) {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
          }
        } else {
          reject(response);
        }
      });
    });
  };

  getVendorByID = (id) => {
    return new Promise((resolve, reject) => {
      http.get("vendor/" + id).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };

  deleteProducts = (id) => {
    return new Promise((resolve, reject) => {
      http.delete(`products/${id}`).then((response) => {
        if (response.code == 200) {
          resolve(response);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  metaApproveReject = (data) => {
    return new Promise((resolve, reject) => {
      http.post("meta-suggestions-update", data).then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  createCMS = (data) => {
    return new Promise((resolve, reject) => {
      http.post("cms", data).then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  createHelpVideos = (data) => {
    return new Promise((resolve, reject) => {
      http.post("help-videos", data).then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  getHelpVideoById = (id) => {
    return new Promise((resolve, reject) => {
      http.get("help-videos/" + id).then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  updateHelpVideoById = (id, data) => {
    return new Promise((resolve, reject) => {
      http.post("help-videos/" + id, data).then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  getCMSById = (id) => {
    return new Promise((resolve, reject) => {
      http.get("cms/" + id).then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  updateCMS = (id, data) => {
    return new Promise((resolve, reject) => {
      http.post("cms/" + id, data).then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  updateGlobalData = (id, data) => {
    return new Promise((resolve, reject) => {
      http.post("master-product/" + id, data).then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  updateAdminDevice = (id, data) => {
    return new Promise((resolve, reject) => {
      http.post("admin-devices/" + id, data).then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  searchCategory = (storeId, search, type) => {
    return new Promise((resolve, reject) => {
      http
        .get(
          `category-search?store_id=${storeId}&search=${search}&category_type=${
            type ?? "Product"
          }`,
        )
        .then((response) => {
          if (response.code == 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        });
    });
  };

  updateDigitalScreenStatus = (id, data) => {
    return new Promise((resolve, reject) => {
      http.post("digital-screen-update/" + id, data).then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  getDigitalScreenAnalytics = () => {
    return new Promise((resolve, reject) => {
      http.get("digital-screen-statistics").then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  updateQuickStatus = (data) => {
    return new Promise((resolve, reject) => {
      http.post("quick-update", data).then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  addVendor = (form) => {
    return new Promise((resolve, reject) => {
      http.post("vendor", form).then((response) => {
        if (response) {
          resolve(response);
          if (response.status == 201) {
            store.dispatch(
              showMessage({
                message: "Vendor Created Successfully",
                variant: "success",
              }),
            );
          } else if (response.code === 504) {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
          } else {
            // store.dispatch(
            //   showMessage({ message: response.message, variant: "error" })
            // );
          }
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  getAddressByPincode = (pincode) => {
    return new Promise((resolve, reject) => {
      http.get("address-details/" + pincode).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else if (response.code === 504) {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
          }
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  updateVendor = (id, form) => {
    return new Promise((resolve, reject) => {
      http.post("vendor/" + id, form).then((response) => {
        if (response) {
          resolve(response);
          if (response.code === 200) {
            store.dispatch(
              showMessage({
                message: "User Updated Successfully",
                variant: "success",
              }),
            );
          } else if (response.code === 504) {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
          }
        } else {
          reject(response);
        }
      });
    });
  };

  resendOTP = (form) => {
    return new Promise((resolve, reject) => {
      http.post("resend-otp", form).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  downloadQR = (form) => {
    return new Promise((resolve, reject) => {
      http.post("empty-qr-assign", form).then((response) => {
        if (response) {
          resolve(response);
          if (response.code === 200) {
            store.dispatch(
              showMessage({
                message: "QR Download Successfully",
                variant: "success",
              }),
            );
          } else if (response.code === 504) {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
          }
        } else {
          reject(response);
        }
      });
    });
  };

  addCustomer = (form) => {
    return new Promise((resolve, reject) => {
      http.post("customer", form).then((response) => {
        if (response) {
          resolve(response);
          if (response.status == 201) {
            store.dispatch(
              showMessage({
                message: "Vendor Created Successfully",
                variant: "success",
              }),
            );
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  getCustomerByID = (id) => {
    return new Promise((resolve, reject) => {
      http.get("customer/" + id).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  getStoreStatistics = (id) => {
    return new Promise((resolve, reject) => {
      http.get("store-statistics/" + id).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  createCapital = (form) => {
    return new Promise((resolve, reject) => {
      http.post("capital", form).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  settleCapital = (form) => {
    return new Promise((resolve, reject) => {
      http.post("settled-capital", form).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  sendAdvertisementRequest(id) {
    return new Promise((resolve, reject) => {
      http
        .get("send-advertisement-request?advertisement_id=" + id)
        .then((response) => {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        });
    });
  }

  searchStores = (query) => {
    return new Promise((resolve, reject) => {
      http.get("store-search?search=" + query).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  getAllAdsStatistics = () => {
    return new Promise((resolve, reject) => {
      http.get("advertisement-dashboard-statistics").then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  getAdStatisticsBydId = (id) => {
    return new Promise((resolve, reject) => {
      http.get("ads-analytics?id=" + id).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  createPrintingSize = (id, form) => {
    return new Promise((resolve, reject) => {
      const url = id ? "printing-size/" + id : "printing-size";
      http.post(url, form).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  createPrintingFeature = (id, form) => {
    return new Promise((resolve, reject) => {
      const url = id ? "printing-features/" + id : "printing-features";
      http.post(url, form).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  getMaterialQualityById = (id) => {
    return new Promise((resolve, reject) => {
      http.get(`printing-material-qualities/` + id).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  createProductQuality = (id, form) => {
    return new Promise((resolve, reject) => {
      const url = id
        ? "printing-material-qualities/" + id
        : "printing-material-qualities";
      http.post(url, form).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };
  createProductMaterial = (form, id) => {
    return new Promise((resolve, reject) => {
      http
        .post(id !== "" ? `printing-material/${id}` : "printing-material", form)
        .then((response) => {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        });
    });
  };
  getProductQualityById = (id) => {
    return new Promise((resolve, reject) => {
      http.get("printing-material/" + id).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  getPrintingFeatureById = (id) => {
    return new Promise((resolve, reject) => {
      http.get("printing-features/" + id).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  getPrintingSizeById = (id) => {
    return new Promise((resolve, reject) => {
      http.get("printing-size/" + id).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  getVendorStatistics = (id) => {
    return new Promise((resolve, reject) => {
      http.get("vendor-dashboard-statistics/" + id).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };

  getCustomerStatistics = () => {
    return new Promise((resolve, reject) => {
      http.get("customer-dashboard-statistics").then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };

  getSellerStatistics = () => {
    return new Promise((resolve, reject) => {
      http.get("seller-dashboard-statistics").then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          reject(response);
        }
      });
    });
  };
  getSoftwareImprovementStatistics = () => {
    return new Promise((resolve, reject) => {
      http.get("software-improvement-dashboard-statistics").then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          reject(response);
        }
      });
    });
  };

  getPaymentConfig = (store_id) => {
    return new Promise((resolve, reject) => {
      http.get("payment-config?store_id=" + store_id).then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  updatePayoutRequest = (id, form) => {
    return new Promise((resolve, reject) => {
      http.post("payout/" + id, form).then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  getUserConfig = () => {
    return new Promise((resolve, reject) => {
      http.get("user-config").then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  getActiveUserStatistics = () => {
    return new Promise((resolve, reject) => {
      http.get("active-user-dashboard-statistics").then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          reject(response);
        }
      });
    });
  };
  getAdsDesignStatistics = () => {
    return new Promise((resolve, reject) => {
      http.get("ads-design-statistics").then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          reject(response);
        }
      });
    });
  };

  getBalanceStatistics = () => {
    return new Promise((resolve, reject) => {
      http.get("balance-dashboard-statistics").then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          reject(response);
        }
      });
    });
  };

  getWalletStatistics = () => {
    return new Promise((resolve, reject) => {
      http.get("wallet-dashboard-statistics").then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          reject(response);
        }
      });
    });
  };

  updateAppConfigs = (form) => {
    return new Promise((resolve, reject) => {
      http.post("config-update", form).then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  pollStaticalData = (adv_id) => {
    return new Promise((resolve, reject) => {
      http.get("poll-statical-data/" + adv_id).then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  productUnitUpdate = (form) => {
    return new Promise((resolve, reject) => {
      http.post("product-unit-update", form).then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  getDashboardData = (url, store_id) => {
    return new Promise((resolve, reject) => {
      http.get(url + "?store_id=" + store_id).then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  getOpeningBalance = (store_id) => {
    return new Promise((resolve, reject) => {
      http.get("opening-balance?store_id=" + store_id).then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  updateOpeningBalance = (id, form) => {
    return new Promise((resolve, reject) => {
      http.post("opening-balance/" + id, form).then((response) => {
        if (response) {
          if (response.code == 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  deleteProductImage = (id) => {
    return new Promise((resolve, reject) => {
      http.get("delete-product-image/" + id).then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  getProductById = (id, isGlobal) => {
    return new Promise((resolve, reject) => {
      http
        .get(isGlobal ? `master-product/${id}` : `products/${id}`)
        .then((response) => {
          if (response) {
            if (response.code === 200) {
              resolve(response.data);
            } else {
              store.dispatch(
                showMessage({ message: response.message, variant: "error" }),
              );
              reject(response);
            }
          }
        });
    });
  };

  createProduct = (form, isGlobal) => {
    return new Promise((resolve, reject) => {
      http
        .post(isGlobal ? "master-product" : "products", form)
        .then((response) => {
          if (response) {
            if (response.code === 200) {
              resolve(response.data);
            } else {
              store.dispatch(
                showMessage({ message: response.message, variant: "error" }),
              );
              reject(response);
            }
          }
        });
    });
  };

  getAllTransactionDetails = (query) => {
    return new Promise((resolve, reject) => {
      http.get("transaction-details" + query).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  updateProduct = (id, form, isGlobal) => {
    return new Promise((resolve, reject) => {
      http
        .post(isGlobal ? `master-product/${id}` : `products/${id}`, form)
        .then((response) => {
          if (response) {
            if (response.code === 200) {
              resolve(response.data);
            } else {
              store.dispatch(
                showMessage({ message: response.message, variant: "error" }),
              );
              reject(response);
            }
          }
        });
    });
  };

  createSupplier = (form) => {
    return new Promise((resolve, reject) => {
      http.post("supplier", form).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  getSupplierById = (id) => {
    return new Promise((resolve, reject) => {
      http.get("supplier/" + id).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  updateSupplier = (id, form) => {
    return new Promise((resolve, reject) => {
      http.post("supplier/" + id, form).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  ceateAssets = (form) => {
    return new Promise((resolve, reject) => {
      http.post("asset", form).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  getBalanceSheet = (store_id) => {
    return new Promise((resolve, reject) => {
      http.get(`balance-sheet?store_id=${store_id}`).then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  getCreditAnalytics = (type, store_id) => {
    return new Promise((resolve, reject) => {
      http
        .get(`get-credit-statical?type=${type}&store_id=${store_id}`)
        .then((response) => {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        });
    });
  };

  getAllExpensesHead = () => {
    return new Promise((resolve, reject) => {
      http.get("get-all-expenses").then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  updateExpensesHead = (form) => {
    return new Promise((resolve, reject) => {
      http.post("update-expenses", form).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  deleteExepenses = (id, form) => {
    return new Promise((resolve, reject) => {
      http.delete("delete-expenses/" + id, form).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  createExpenses = (form) => {
    return new Promise((resolve, reject) => {
      http.post("fill-expenses", form).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  deleteExpenses = (id) => {
    return new Promise((resolve, reject) => {
      http.delete("delete-expenses/" + id).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  getAssetsAnalytics = (store_id) => {
    return new Promise((resolve, reject) => {
      http.get("get-asset-statical?store_id=" + store_id).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  createExpensesHead = (form) => {
    return new Promise((resolve, reject) => {
      http.post("expenses", form).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  getProfitAndLoss = (store_id) => {
    return new Promise((resolve, reject) => {
      http
        .get(`profit-and-loss-account?store_id=${store_id}`)
        .then((response) => {
          if (response.code == 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        });
    });
  };

  createProductCategory = (form) => {
    return new Promise((resolve, reject) => {
      http.post("category", form).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  updateProductCategory = (id, form) => {
    return new Promise((resolve, reject) => {
      http.post("category/" + id, form).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            reject(response);
          }
        }
      });
    });
  };

  getUnitById = (id) => {
    return new Promise((resolve, reject) => {
      http.get("unit/" + id).then((response) => {
        if (response.code === 200) {
          resolve(response);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  createUnits = (form) => {
    return new Promise((resolve, reject) => {
      http.post("unit", form).then((response) => {
        if (response.code === 200) {
          resolve(response);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  updateUnits = (id, form) => {
    return new Promise((resolve, reject) => {
      http.post("unit/" + id, form).then((response) => {
        if (response.code === 200) {
          resolve(response);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  createTax = (form) => {
    return new Promise((resolve, reject) => {
      http.post("tax", form).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  getTaxById = (id) => {
    return new Promise((resolve, reject) => {
      http.get("tax/" + id).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  updateTax = (id, form) => {
    return new Promise((resolve, reject) => {
      http.post("tax/" + id, form).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  getProductCategoryById = (id) => {
    return new Promise((resolve, reject) => {
      http.get("category/" + id).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            reject(response);
          }
        }
      });
    });
  };

  deleteMessage = (id) => {
    return new Promise((resolve, reject) => {
      http.get("delete-message/" + id).then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  otpVerify = (form) => {
    return new Promise((resolve, reject) => {
      http.post("otp-verify", form).then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  walletOtpVerify = (form) => {
    return new Promise((resolve, reject) => {
      http.post("wallet-otp-verify", form).then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  getAgentStatastics = (id) => {
    return new Promise((resolve, reject) => {
      http.get("promoter-statistics?id=" + id).then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  getSavingsStatistics = () => {
    return new Promise((resolve, reject) => {
      http.get("saving-dashboard-statistics").then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          reject(response);
        }
      });
    });
  };

  getAccountingStatistics = () => {
    return new Promise((resolve, reject) => {
      http.get("accounting-dashboard-statistics").then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          reject(response);
        }
      });
    });
  };

  getExpensesStatistics = () => {
    return new Promise((resolve, reject) => {
      http.get("expenses-statical-report").then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          reject(response);
        }
      });
    });
  };

  getManageExpensesStatistics = (month, year) => {
    return new Promise((resolve, reject) => {
      http
        .get(`expenses-statistics?month=${month}&year=${year}`)
        .then((response) => {
          if (response) {
            if (response.code === 200) {
              resolve(response.data);
            } else {
              store.dispatch(
                showMessage({ message: response.message, variant: "error" }),
              );
              reject(response);
            }
          }
        });
    });
  };

  getCashbackStatistics = () => {
    return new Promise((resolve, reject) => {
      http.get("cashback-statical-report").then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          reject(response);
        }
      });
    });
  };

  getPincodeData = (pincode) => {
    return new Promise((resolve, reject) => {
      http.get(`address-details/${pincode}`).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          reject(response);
        }
      });
    });
  };

  getPrintingData = () => {
    return new Promise((resolve, reject) => {
      http.get("printing-statistics").then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          reject(response);
        }
      });
    });
  };
  getCashBackStatistics = () => {
    return new Promise((resolve, reject) => {
      http.get("cashback-dashboard-statistics").then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          reject(response);
        }
      });
    });
  };

  getRefundStatistics = () => {
    return new Promise((resolve, reject) => {
      http.get("refund-dashboard-statistics").then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          reject(response);
        }
      });
    });
  };
  getTODOStatistics = () => {
    return new Promise((resolve, reject) => {
      http.get("refund-dashboard-statistics").then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          reject(response);
        }
      });
    });
  };

  updateCustomer = (id, form) => {
    return new Promise((resolve, reject) => {
      http.post("customer/" + id, form).then((response) => {
        if (response) {
          resolve(response);
          if (response.code === 200) {
            store.dispatch(
              showMessage({
                message: "User Updated Successfully",
                variant: "success",
              }),
            );
          } else if (response.code === 504) {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
          }
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  getVendorStoreByID = (id) => {
    return new Promise((resolve, reject) => {
      http.get("vendor-store-by/" + id).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  addVendorStore = (id, form) => {
    return new Promise((resolve, reject) => {
      http.post("vendor-store-create/" + id, form).then((response) => {
        if (response.code === 200) {
          resolve(response);
          store.dispatch(
            showMessage({
              message: "Store Created Successfully",
              variant: "success",
            }),
          );
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        }
      });
    });
  };

  updateVendorStore = (form) => {
    return new Promise((resolve, reject) => {
      http.post("store-profile-update", form).then((response) => {
        if (response.code === 200) {
          resolve(response);
          store.dispatch(
            showMessage({
              message: "Business Update Successfully",
              variant: "success",
            }),
          );
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        }
      });
    });
  };

  getPrintingRequestById = (id) => {
    return new Promise((resolve, reject) => {
      http.get("printing-request-by/" + id).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  updatePrintingRequest = (form) => {
    return new Promise((resolve, reject) => {
      http.post("printing-request-update", form).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  addMasterCommission(form) {
    return new Promise((resolve, reject) => {
      http.post("master-commission", form).then((response) => {
        if (response.code === 200) {
          resolve(response);
          store.dispatch(
            showMessage({
              message: "Commission Created Successfully",
              variant: "success",
            }),
          );
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        }
      });
    });
  }

  getMasterCommission = (id) => {
    return new Promise((resolve, reject) => {
      http.get("master-commission/" + id).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  updateMasterCommission = (id, form) => {
    return new Promise((resolve, reject) => {
      http.post("master-commission/" + id, form).then((response) => {
        if (response.code === 200) {
          resolve(response);
          store.dispatch(
            showMessage({
              message: "Commission Update Successfully",
              variant: "success",
            }),
          );
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        }
      });
    });
  };

  createQr = (form) => {
    return new Promise((resolve, reject) => {
      http.post("create-empty_qr", form).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response);
          } else if (response.code === 504) {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  updateReportedAd = (form) => {
    return new Promise((resolve, reject) => {
      http.post("reported-ads-update", form).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response);
          } else if (response.code === 504) {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  getRequestedAdDesignById = (id) => {
    return new Promise((resolve, reject) => {
      http.get("ad-design-request_by/" + id).then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  updateRequestedAd = (form) => {
    return new Promise((resolve, reject) => {
      http.post("update-design-request", form).then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  getConversations = () => {
    return new Promise((resolve, reject) => {
      http.get("get-conversations").then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  getChatsById = (id) => {
    return new Promise((resolve, reject) => {
      http.post(`session/${id}/chats`).then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  sendChat = (id, form) => {
    return new Promise((resolve, reject) => {
      http.post("session/send/" + id, form).then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  getAdvertisementType = () => {
    return new Promise((resolve, reject) => {
      http.get("advertisement-type").then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  getAllMetaCategoryData = (query) => {
    return new Promise((resolve, reject) => {
      http.get("all-meta-category?" + query).then((response) => {
        if (response.code === 200) {
          resolve(response);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };

  getMetaCategoryData = (type) => {
    return new Promise((resolve, reject) => {
      http.get(`meta-category?metatype=${type}`).then((response) => {
        if (response) {
          resolve(response);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };

  createDigitalPartnerForm = (form) => {
    return new Promise((resolve, reject) => {
      http.post("forms", form).then((response) => {
        if (response.code === 200) {
          resolve(response?.data);
        } else {
          reject(response);
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        }
      });
    });
  };

  getDigitalPartnerFieldsByFormId = (id) => {
    return new Promise((resolve, reject) => {
      http.get(`form-fields/${id}`).then((response) => {
        if (response.code === 200) {
          resolve(response?.data);
        } else {
          reject(response);
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        }
      });
    });
  };

  createDigitalPartnerFormField = (form) => {
    return new Promise((resolve, reject) => {
      http.post("form-fields", form).then((response) => {
        if (response.code === 200) {
          resolve(response?.data);
        } else {
          reject(response);
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        }
      });
    });
  };

  updateDigitalPartnerFormField = (id, form) => {
    return new Promise((resolve, reject) => {
      http.post(`form-fields/${id}`, form).then((response) => {
        if (response.code === 200) {
          resolve(response?.data);
        } else {
          reject(response);
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        }
      });
    });
  };

  settleIncomeAssets = (form) => {
    return new Promise((resolve, reject) => {
      http.post("settled-income-assets", form).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  getDigitalScreenDetails = (id) => {
    return new Promise((resolve, reject) => {
      http.get(`digital-screen-details/${id}`).then((response) => {
        if (response.code === 200) {
          resolve(response?.data);
        } else {
          reject(response);
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        }
      });
    });
  };

  deleteDigitalPartnerForm = (id) => {
    return new Promise((resolve, reject) => {
      http.delete(`forms/${id}`).then((response) => {
        if (response.code === 200) {
          resolve(response?.data);
        } else {
          reject(response);
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        }
      });
    });
  };

  deleteDigitalPartnerFormField = (id) => {
    return new Promise((resolve, reject) => {
      http.delete(`form-fields/${id}`).then((response) => {
        if (response.code === 200) {
          resolve(response?.data);
        } else {
          reject(response);
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        }
      });
    });
  };

  getMetaCategory = (type) => {
    return new Promise((resolve, reject) => {
      http
        .get(
          type === "custom"
            ? `get-meta-category?custom=allConfigData`
            : `get-meta-category?type=${type}`,
        )
        .then((response) => {
          if (response.code === 200) {
            resolve(response);
          } else if (response.code === 504) {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
          } else {
            reject(response);
          }
        });
    });
  };

  getMetaCategoryById = (id) => {
    return new Promise((resolve, reject) => {
      http.get("meta-category/" + id).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };

  addMetaCategory(form) {
    return new Promise((resolve, reject) => {
      http.post("meta-category", form).then((response) => {
        if (response.code === 200) {
          resolve(response);
          store.dispatch(
            showMessage({
              message: "Meta Category Created Successfully",
              variant: "success",
            }),
          );
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        }
      });
    });
  }

  updateAdStatus = (form) => {
    return new Promise((resolve, reject) => {
      http.post("update-advertisement-status", form).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  updateMetaCategory = (id, form) => {
    return new Promise((resolve, reject) => {
      http.post("meta-category/" + id, form).then((response) => {
        if (response.code === 200) {
          resolve(response);
          store.dispatch(
            showMessage({
              message: "Meta Category Update Successfully",
              variant: "success",
            }),
          );
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        }
      });
    });
  };

  getMasterCashbackById = (id) => {
    return new Promise((resolve, reject) => {
      http.get("cashback/" + id).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };

  deleteReportedAd = (id) => {
    return new Promise((resolve, reject) => {
      http.get("reported-ads-delete/" + id).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  getNotificationList = (page) => {
    return new Promise((resolve, reject) => {
      http.get("get-notifications?page=" + page).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  readNotificationById = (id) => {
    return new Promise((resolve, reject) => {
      http.post("read-notifications/" + id).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  deleteMultiViewTime = (id) => {
    return new Promise((resolve, reject) => {
      http.get("multi-view-time-delete/" + id).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  updateMasterCashback = (id, form) => {
    return new Promise((resolve, reject) => {
      http.post("cashback/" + id, form).then((response) => {
        if (response.code === 200) {
          resolve(response);
          store.dispatch(
            showMessage({
              message: "Master Cashback Update Successfully",
              variant: "success",
            }),
          );
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        }
      });
    });
  };

  createPrintingPrice = (form) => {
    return new Promise((resolve, reject) => {
      http.post("printing-variations-create", form).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  createMaterialQuality = (id, form) => {
    const url = id
      ? "printing-material-qualities/" + id
      : "printing-material-qualities";
    return new Promise((resolve, reject) => {
      http.post(url, form).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  getPrinitngPriceById = (id) => {
    return new Promise((resolve, reject) => {
      http.get(`printing-master-prices/${id}/update`).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  updatePrintingPrices = (id, form) => {
    return new Promise((resolve, reject) => {
      http.post("printing-price/" + id, form).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };

  getPrintingRequestById = (id) => {
    return new Promise((resolve, reject) => {
      http.get("printing-request-by/" + id).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };

  audienceFilter = (query) => {
    return new Promise((resolve, reject) => {
      http.post(`audience-filter?${query}`).then((response) => {
        if (response.code === 200) {
          resolve(response);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response?.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };

  getPartnerPromoterDetails = (partnerId) => {
    return new Promise((resolve, reject) => {
      http.get(`partner-promoter/${partnerId}`).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };

  getLocations = (search, search_type) => {
    return new Promise((resolve, reject) => {
      let url = `location-search?search=${search}`;

      if (search_type) {
        url += `&search_type=${search_type}`;
      }

      http.get(url).then((response) => {
        if (response.code === 200) {
          resolve(response);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response?.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };

  getCommissionRate = (type) => {
    return new Promise((resolve, reject) => {
      http.get(`commission-rate?type=${type}`).then((response) => {
        if (response.code === 200) {
          resolve(response);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  getVendorList = (name) => {
    return new Promise((resolve, reject) => {
      http.get(`get-vendor-list?search_by_name=${name}`).then((response) => {
        if (response.code === 200) {
          resolve(response);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  getVendorStore = (id) => {
    return new Promise((resolve, reject) => {
      http.get(`get-vendor-store/${id}`).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  addMasterPrinting(form) {
    return new Promise((resolve, reject) => {
      http.post("master-printing", form).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        }
      });
    });
  }

  createOrder = (form) => {
    return new Promise((resolve, reject) => {
      http.post("create-order", form).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else if (response.code === 504) {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  createPaymentOrder = (form) => {
    return new Promise((resolve, reject) => {
      http.post("create-payment-order", form).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else if (response.code === 504) {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  orderComplete = (form) => {
    return new Promise((resolve, reject) => {
      http.post("order-complete", form).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else if (response.code === 504) {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  updateAdvertisement = (id, form) => {
    return new Promise((resolve, reject) => {
      http.post("advertisement/" + id, form).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  deleteAdvertisementData = (form) => {
    return new Promise((resolve, reject) => {
      http.post("delete-advertisement-data", form).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else if (response.code === 504) {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  getAdvertisementStatistics = (id) => {
    return new Promise((resolve, reject) => {
      http.get("ads-analytics?id=" + id).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else if (response.code === 504) {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
          }
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  getAdvertisementById = (id) => {
    return new Promise((resolve, reject) => {
      http.get("advertisement/" + id).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else if (response.code === 504) {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
          }
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  updateMasterPrinting = (id, form) => {
    return new Promise((resolve, reject) => {
      http.post("master-printing/" + id, form).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        }
      });
    });
  };

  getMasterPrinting = (id) => {
    return new Promise((resolve, reject) => {
      http.get(`master-printing/${id}`).then((response) => {
        if (response.code === 200) {
          resolve(response);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };

  createAdvertisement = (form) => {
    return new Promise((resolve, reject) => {
      http.post("advertisement", form).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  deleteAdvertisement = (id) => {
    return new Promise((resolve, reject) => {
      http.delete("advertisement/" + id).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else if (response.code === 504) {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  accountingSellCustomer = (search) => {
    return new Promise((resolve, reject) => {
      http.get("user-business-list?search=" + search).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  getStates = (id) => {
    return new Promise((resolve, reject) => {
      http.get("state-list?country_id=" + id).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  updateBarcode = (form) => {
    return new Promise((resolve, reject) => {
      http.post("update-barcode", form).then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  getDropdownDataWithPagination = (resource, search) => {
    return new Promise((resolve, reject) => {
      const url = search ? resource + `&search=${search}` : resource;
      http.get("/" + url).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  getPuchaseById = (id) => {
    return new Promise((resolve, reject) => {
      http.get("purchase/" + id).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  getSaleById = (id) => {
    return new Promise((resolve, reject) => {
      http.get("sale/" + id).then((response) => {
        if (response) {
          if (response.code == 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  searchHSNCode = (search) => {
    return new Promise((resolve, reject) => {
      http.get(`hsn-code?search=${search}`).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  createHSNCode = (data) => {
    return new Promise((resolve, reject) => {
      http.post("/create-hsn-code", data).then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  getStoresProducts = (query) => {
    return new Promise((resolve, reject) => {
      http.get("products" + query).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  paymentsAndReceipts = (form) => {
    return new Promise((resolve, reject) => {
      http.post("payments-and-receipts", form).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  searchMasterProduct = (store_id, search, itemType) => {
    return new Promise((resolve, reject) => {
      http
        .get(
          "search-master-product?store_id=" +
            store_id +
            "&search=" +
            search +
            "&type=" +
            itemType,
        )
        .then((response) => {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        });
    });
  };

  notificationSubscribe = (form) => {
    return new Promise((resolve, reject) => {
      http.post("subscribe", form).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  notificationUnsubscribe = (form) => {
    return new Promise((resolve, reject) => {
      http.post("unsubscribe", form).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  saleReturn = (form) => {
    return new Promise((resolve, reject) => {
      http.post("sale-return", form).then((response) => {
        if (response) {
          if (response.code == 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  createQuotation = (form) => {
    return new Promise((resolve, reject) => {
      http.post("quotation", form).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  getWalletStaticalData = (storeId) => {
    return new Promise((resolve, reject) => {
      http
        .get(`wallet-statical-report?store_id=${storeId}`)
        .then((response) => {
          if (response) {
            if (response.code === 200) {
              resolve(response.data);
            } else {
              store.dispatch(
                showMessage({ message: response.message, variant: "error" }),
              );
              reject(response);
            }
          }
        });
    });
  };

  getWalletBalance = (storeId) => {
    return new Promise((resolve, reject) => {
      http.get("admin-wallets").then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  createSale = (form) => {
    return new Promise((resolve, reject) => {
      http.post("sale", form).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  pollsStaticalData = (id) => {
    return new Promise((resolve, reject) => {
      http.get(`polls-report-widgets/${id}`).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  getExpensesGraphs = (type, store_id) => {
    return new Promise((resolve, reject) => {
      http
        .get(`expenses-graphs?type=${type}&store_id=${store_id}`)
        .then((response) => {
          if (response.code == 200) {
            resolve(response);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        });
    });
  };

  getExpensesCategoryGraph = (month, store_id) => {
    return new Promise((resolve, reject) => {
      http
        .get(
          `fill-expenses-list?month=${month}&type=categories&item_type=expenses&store_id=${store_id}`,
        )
        .then((response) => {
          if (response.code == 200) {
            resolve(response);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        });
    });
  };

  getProductsByStore = (store_id, search, searchType) => {
    let url = `vendor-product-service?store_id=${store_id}&search=${search}`;
    if (searchType == "imei") {
      url += "&type=imei";
    }
    return new Promise((resolve, reject) => {
      http.get(url).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  getCategoriesStoreId = () => {
    return new Promise((resolve, reject) => {
      http.get("/category?type=Product").then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  getUnitsStoreId = (storeId) => {
    return new Promise((resolve, reject) => {
      http.get(`/get-unit?store_id=${storeId}`).then((response) => {
        if (response.code === 200) {
          resolve(response.data);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  createQuickSale = (form) => {
    return new Promise((resolve, reject) => {
      http.post("quick-sale", form).then((response) => {
        if (response) {
          if (response.code == 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  purchaseReturn = (form) => {
    return new Promise((resolve, reject) => {
      http.post("purchase-return", form).then((response) => {
        if (response) {
          if (response.code == 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  createPurchase = (form) => {
    return new Promise((resolve, reject) => {
      http.post("purchase", form).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  updatePurchase = (id, form) => {
    return new Promise((resolve, reject) => {
      http.post("purchase/" + id, form).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
            reject(response);
          }
        }
      });
    });
  };

  duplicateAdvertisement = (form) => {
    return new Promise((resolve, reject) => {
      http.post("advertisement-duplicate", form).then((response) => {
        if (response.code == 200) {
          resolve(response.data);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  updateReview = (form) => {
    return new Promise((resolve, reject) => {
      http.post("hide-review-request-update", form).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response.data);
          } else if (response.code === 504) {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
          } else {
            reject(response);
          }
        }
      });
    });
  };

  deleteRowData = (url, id) => {
    return new Promise((resolve, reject) => {
      http.delete(`${url}/` + id).then((response) => {
        if (response) {
          if (response.code === 200) {
            resolve(response);
          } else if (response.code === 504) {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
          }
        } else {
          reject(response);
        }
      });
    });
  };

  getAllPermission = (id) => {
    return new Promise((resolve, reject) => {
      http.get("permission").then((response) => {
        if (response.code === 200) {
          resolve(response);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };

  getUser = (userId) => {
    return new Promise((resolve, reject) => {
      http.get("getuser/" + userId).then((response) => {
        if (response.code === 200) {
          resolve(response);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };

  clearLoginAttempts = (userId) => {
    return new Promise((resolve, reject) => {
      http.get("clearLoginAttempts/" + userId).then((response) => {
        if (response) {
          resolve(response);

          if (response.code === 200) {
            store.dispatch(
              showMessage({
                message: response.data.message,
                variant: "success",
              }),
            );
          } else if (response.code === 504) {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
          }
        } else {
          reject(response);
        }
      });
    });
  };

  getNotifications = (query) => {
    return new Promise((resolve, reject) => {
      http.get("getNotification", query).then((response) => {
        if (response.code === 200) {
          resolve(response);
        } else if (response.code === 504) {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
        } else {
          reject(response);
        }
      });
    });
  };

  getPartnerPromoter = (search) => {
    return new Promise((resolve, reject) => {
      http.get(`promoter-partner-search?search=${search}`).then((response) => {
        if (response.code === 200) {
          resolve(response);
        } else {
          reject(response);
        }
      });
    });
  };

  verifySecretKey = (data) => {
    return new Promise((resolve, reject) => {
      http.post(`secret-code`, data).then((response) => {
        if (response.code === 200) {
          resolve(response);
        } else {
          reject(response);
        }
      });
    });
  };

  sendNotifications = (data) => {
    return new Promise((resolve, reject) => {
      http.post(`send-notifications`, data).then((response) => {
        if (response.code === 200) {
          resolve(response);
        } else {
          store.dispatch(
            showMessage({ message: response.message, variant: "error" }),
          );
          reject(response);
        }
      });
    });
  };

  getPendingCashback = (data) => {
    return new Promise((resolve, reject) => {
      http.get(`pending-cashback-list`, data).then((response) => {
        if (response.code === 200) {
          resolve(response);
        } else {
          reject(response);
        }
      });
    });
  };

  /**
   *
   * @param {*} type
   * @returns
   */

  updateTheme = (themeData) => {
    return new Promise((resolve, reject) => {
      http.post("auth/theme-update", themeData).then((response) => {
        if (response) {
          resolve(response);
          if (response.code === 200) {
            store.dispatch(
              showMessage({
                message: "Theme Successfully Updated!",
                variant: "success",
              }),
            );
          } else if (response.code === 504) {
            store.dispatch(
              showMessage({ message: response.message, variant: "success" }),
            );
          } else {
            store.dispatch(
              showMessage({ message: response.message, variant: "error" }),
            );
          }
        } else {
          reject(response);
        }
      });
    });
  };

  getAccessToken = () => {
    return window.localStorage.getItem(AppConfig.localAppKey);
  };
}

const instance = new ApiService();

export default withRouter(instance);
