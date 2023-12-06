import FuseSidePanel from '@fuse/core/FuseSidePanel';
import { memo } from 'react';
import NavigationShortcuts from '../../shared-components/NavigationShortcuts';
import { useSelector } from 'react-redux';

function LeftSideLayout3() {
  const _allPermissions = useSelector(({ auth }) => auth.permissions);
  const permissions = [];
  if (typeof _allPermissions !== 'undefined') {
    _allPermissions.forEach(element => {
      permissions.push(element.name);
    });
  }

  return (
    <>
      <FuseSidePanel>
        <NavigationShortcuts className="py-16 px-8" variant="vertical" permissions={permissions} />
      </FuseSidePanel>
    </>
  );
}

export default memo(LeftSideLayout3);
