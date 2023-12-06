const permissionUtils = {
	/**
	 *
	 * @param {*} permission
	 * @param {*} permissions
	 * @returns
	 */

	hasPermission(permission, permissions) {
		let new_Permissions = [];

		if (typeof permissions !== 'undefined' && permissions.length > 0) {
			permissions.map((element, key) => {
				if (element.name === undefined) {
					new_Permissions.push(element);
				} else {
					new_Permissions.push(element.name);
				}
			});
		}

		if (
			typeof new_Permissions !== 'undefined' &&
			typeof new_Permissions[0] !== 'undefined' &&
			new_Permissions.length > 0
		) {
			return new_Permissions.indexOf(permission) > -1;
		}
	}
};

export default permissionUtils;
