import { createSlice } from "@reduxjs/toolkit";
import { showMessage } from "app/store/fuse/messageSlice";
// import commonUtils from 'utils/commonUtils';
import { setCitiesData } from "./citySlice";
import { setStatesData } from "./statesSlice";
// import { setUserData } from './userSlice';
import jwtService from "src/app/services/jwtService";
import ApiService from "src/app/services/apiService";
import commonUtils from "src/utils/commonUtils";
import { setUser } from "./userSlice";

export const submitLogin =
  ({ email, password }) =>
  async (dispatch) => {
    return jwtService
      .signInWithEmailAndPassword(email, password)
      .then((user) => {
        dispatch(setUser(user));

        return dispatch(loginSuccess());
      })
      .catch((error) => {
        return dispatch(loginError(error));
      });
  };

export const submitSetState = (query) => async (dispatch) => {
  return ApiService.getState(query)
    .then((states) => {
      let stateArray = [];
      states.data.data.forEach((element) => {
        stateArray.push({ name: element.name, id: element.id });
      });
      dispatch(setStatesData(stateArray));
      // return dispatch(commonSucess());
    })
    .catch((error) => {
      if (error.code === 422) {
        commonUtils.redirectionPage(`${process.env.PUBLIC_URL}/logout`);
      }
      // return dispatch(commonError(error));
    });
};

export const submitSetCity = (query) => async (dispatch) => {
  return ApiService.getCity(query)
    .then((cities) => {
      let cityArray = [];
      cities.forEach((element) => {
        cityArray.push({ name: element.name, id: element.id });
      });
      return dispatch(setCitiesData(cityArray));
    })
    .catch((error) => {
      if (error.code === 422) {
        commonUtils.redirectionPage(`${process.env.PUBLIC_URL}/logout`);
      }
      // return dispatch(commonError(error));
    });
};

export const submitUserRoles = (query) => async (dispatch) => {
  // return ApiService.getAllRoles(query)
  // 	.then(roles => {
  // 		let rolesArray = [];
  // 		roles.data.forEach(element => {
  // 			rolesArray.push(element);
  // 		});
  // 		return dispatch(setRolesData(rolesArray));
  // 	})
  // 	.catch(error => {
  // 		return dispatch(commonError(error));
  // 	});
};

const initialState = {
  success: false,
  error: {
    username: null,
    password: null,
  },
};

const loginSlice = createSlice({
  name: "login",
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.success = true;
    },
    loginError: (state, action) => {
      state.success = false;
      state.error = action.payload;
    },
    commonError: (state, action) => {
      state.success = false;
      state.error = action.payload;
    },
    commonSucess: (state, action) => {
      state.success = true;
      state.error = action.payload;
    },
  },
  extraReducers: {},
});

export const { loginSuccess, loginError, commonError, commonSucess } =
  loginSlice.actions;

export default loginSlice.reducer;
