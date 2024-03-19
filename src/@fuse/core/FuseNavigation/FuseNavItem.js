import { useSelector } from "react-redux";

const components = {};

export function registerComponent(name, Component) {
  components[name] = Component;
}

export default function FuseNavItem(props) {
  const userRole = useSelector(({ auth }) => auth.user.role)
  const Permissions = useSelector(({ auth }) => auth.permissions)
  const _allPermissions = []

  if (typeof Permissions !== 'undefined') {
    Permissions.forEach(element => {
      _allPermissions.push(element.name)
    })
  }

  if (typeof props?.children !== 'undefined' && props?.children?.length > 0) {
    let updatedItems = props?.children?.filter(item => {
      if (typeof item?.role !== 'undefined' && item?.role?.length > 0) {
        let hasPermissionsToSubNav = ''
        _allPermissions.forEach(element => {
          if (typeof item?.permission !== 'undefined') {
            if (element === item?.permission?.[0]) {
              hasPermissionsToSubNav = true
            }
          }
        })
        if (item?.role?.[0] === userRole?.[0] && hasPermissionsToSubNav) {
          return true
        }
      }
      // return false
      return true
    })
    props = {
      ...props,
      item: {
        ...props?.item,
        children: [...updatedItems]
      }
    }
  }

  const C = components[props.type];
  return C ? <C {...props} /> : null;
}
