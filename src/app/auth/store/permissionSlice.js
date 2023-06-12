import { createSlice } from '@reduxjs/toolkit';
// import 'firebase/auth';

export const setPermissionsData = permissions => async (dispatch, getState) => {
	dispatch(setPermissions(permissions));
};

const initialState = {
	permissions: [] // guest
};

const permissionsSlice = createSlice({
	name: 'auth/permissions',
	initialState,
	reducers: {
		setPermissions: (state, action) => action.payload
	},
	extraReducers: {}
});

export const { setPermissions } = permissionsSlice.actions;

export default permissionsSlice.reducer;
