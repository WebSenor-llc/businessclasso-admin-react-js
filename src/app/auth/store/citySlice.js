import { createSlice } from '@reduxjs/toolkit';
import 'firebase/auth';

export const setCitiesData = states => async (dispatch, getState) => {
	// dispatch(setDefaultSettings(getState().fuse.settings));

	dispatch(setCities(states));
};

const initialState = {
	states: [] // guest
};

const citySlice = createSlice({
	name: 'auth/cities',
	initialState,
	reducers: {
		setCities: (state, action) => action.payload
	},
	extraReducers: {}
});

export const { setCities } = citySlice.actions;

export default citySlice.reducer;
