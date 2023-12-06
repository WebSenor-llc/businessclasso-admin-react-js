import { createSlice } from '@reduxjs/toolkit';
import 'firebase/auth';

export const setRolesData = roles => async (dispatch, getState) => {
	dispatch(setRoles(roles));
};

const initialState = {
	roles: [] // guest
};

const rolesSlice = createSlice({
	name: 'auth/roles',
	initialState,
	reducers: {
		setRoles: (state, action) => action.payload
	},
	extraReducers: {}
});

export const { setRoles } = rolesSlice.actions;

export default rolesSlice.reducer;
