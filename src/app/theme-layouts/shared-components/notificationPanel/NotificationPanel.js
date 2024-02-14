import FuseScrollbars from '@fuse/core/FuseScrollbars';
import { styled } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import Typography from '@mui/material/Typography';
import withReducer from 'app/store/withReducer';
import React, { memo, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import NotificationCard from './NotificationCard';
import reducer from './store';
import { closeNotificationPanel, selectNotificationPanelState, toggleNotificationPanel } from './store/stateSlice';
import apiService from 'src/app/services/apiService/apiService';
import FuseLoading from '@fuse/core/FuseLoading';
import { setUser } from 'app/store/userSlice';

const StyledSwipeableDrawer = styled(SwipeableDrawer)(({ theme }) => ({
  '& .MuiDrawer-paper': {
    backgroundColor: theme.palette.background.default,
    width: 400,
  },
}));

function NotificationPanel() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state?.user)
  const state = useSelector(selectNotificationPanelState);
  const [loading, setloading] = useState(false)
  const [notifications, setNotifications] = useState([])

  function getNotifications() {
    setloading(true)
    apiService.getNotificationList().then(res => {
      if (res?.code == 200) {
        const temp = []
        res?.data?.data?.forEach(item => {
          temp.push({ ...item, data: item?.data ? JSON.parse(item?.data) : null })
        })
        setNotifications(temp)
        const tempUser = { ...user }
        tempUser.notificationCounts = res?.notification_count
        dispatch(setUser(tempUser))
      }
    }).catch(error => console.log(error)).finally(() => setloading(false))
  }

  useEffect(() => {
    getNotifications()
  }, [])

  function handleClose() {
    dispatch(closeNotificationPanel());
  }

  return (
    <StyledSwipeableDrawer
      open={state}
      anchor="right"
      onOpen={(ev) => { }}
      onClose={(ev) => dispatch(toggleNotificationPanel())}
      disableSwipeToOpen
    >
      <IconButton className="m-4 absolute top-0 right-0 z-999" onClick={handleClose} size="large">
        <FuseSvgIcon color="action">heroicons-outline:x</FuseSvgIcon>
      </IconButton>

      {loading ? (
        <FuseLoading />
      ) : (
        <React.Fragment>
          {notifications?.length > 0 ? (
            <FuseScrollbars className="p-16">
              <div className="flex flex-col">
                <div className="flex justify-between items-end mb-36">
                  <Typography className="text-28 font-semibold leading-none">Notifications</Typography>
                </div>
                {notifications?.map((item) => (
                  <NotificationCard
                    key={item?.id}
                    className="mb-16"
                    item={item}
                    notifications={notifications}
                    setNotifications={setNotifications}
                  />
                ))}
              </div>
            </FuseScrollbars>
          ) : (
            <div className="flex flex-1 items-center justify-center p-16">
              <Typography className="text-24 text-center" color="text.secondary">
                There are no notifications for now.
              </Typography>
            </div>
          )}
        </React.Fragment>
      )}
    </StyledSwipeableDrawer>
  );
}

export default withReducer('notificationPanel', reducer)(memo(NotificationPanel));
