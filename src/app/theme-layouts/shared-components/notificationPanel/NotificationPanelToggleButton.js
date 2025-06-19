import Badge from '@mui/material/Badge';
import IconButton from '@mui/material/IconButton';
import { useDispatch } from 'react-redux';
import withReducer from 'app/store/withReducer';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import reducer from './store';
import { toggleNotificationPanel } from './store/stateSlice';
import { useEffect, useState } from 'react';

function NotificationPanelToggleButton(props) {
  const dispatch = useDispatch();
  const [notificationCount, setNotificationCount] = useState(localStorage.getItem("notificationCount") || 0)

  useEffect(() => {
    const handleStorageChange = () => {
      setNotificationCount((prev) => prev > 0 ? prev - 1 : 0)
    };

    window.addEventListener("localStorageUpdated", handleStorageChange)

    return () => {
      window.removeEventListener("localStorageUpdated", handleStorageChange)
    }
  }, [])

  return (
    <IconButton
      className="w-40 h-40"
      onClick={(ev) => dispatch(toggleNotificationPanel())}
      size="large"
    >
      <Badge badgeContent={notificationCount} color="secondary">
        {props.children}
      </Badge>
    </IconButton>
  );
}

NotificationPanelToggleButton.defaultProps = {
  children: <FuseSvgIcon>heroicons-outline:bell</FuseSvgIcon>,
};

export default withReducer('notificationPanel', reducer)(NotificationPanelToggleButton);
