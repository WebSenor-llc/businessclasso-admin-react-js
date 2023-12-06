import { createSlice } from "@reduxjs/toolkit";
import "firebase/auth";

export const setStatesData = (states) => async (dispatch, getState) => {
  // dispatch(setDefaultSettings(getState().fuse.settings));

  dispatch(setStates(states));
};

const initialState = {
  states: [], // guest
};

const statesSlice = createSlice({
  name: "auth/states",
  initialState,
  reducers: {
    setStates: (state, action) => action.payload,
  },
  extraReducers: {},
});

export const { setStates } = statesSlice.actions;

export default statesSlice.reducer;
