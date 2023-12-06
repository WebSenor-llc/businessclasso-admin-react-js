import { combineReducers } from '@reduxjs/toolkit';
import cities from './citySlice';
import login from './loginSlice';
import permissions from './permissionSlice';
// import register from './registerSlice';
import roles from './roleSlice';
import states from './statesSlice';
import user from './userSlice';

const authReducers = combineReducers({
	user,
	login,
	// register,
	states,
	cities,
	roles,
	permissions
});

export default authReducers;
