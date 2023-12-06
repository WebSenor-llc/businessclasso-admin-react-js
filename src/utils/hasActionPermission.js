import permissionUtils from "./permissionUtils";

function hasActionPermission(permission, permissions) {

    if (typeof permissions !== 'undefined') {
        return permissionUtils.hasPermission(permission, permissions)
    }
}

export default hasActionPermission