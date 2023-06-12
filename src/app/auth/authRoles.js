import AppConfig from "src/utils/appConfig";

/**
 * Authorization Roles
 */
const authRoles = {
	admin: [localStorage.getItem(AppConfig.localRoleKey)],
	onlyGuest: []
};

export default authRoles;
