import { setPermissionsData } from 'app/auth/store/permissionSlice';
import store from 'app/store';
import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
function AuthUtils() {
	const userRole = useSelector(({ auth }) => auth.user.role);
	const allPermissions = useSelector(({ auth }) => auth.permissions);
	useEffect(() => {
		if (allPermissions.length > 0) {
			store.dispatch(setPermissionsData(allPermissions));
		}
	}, []);

	return <React.Fragment></React.Fragment>;
}
export default AuthUtils;
