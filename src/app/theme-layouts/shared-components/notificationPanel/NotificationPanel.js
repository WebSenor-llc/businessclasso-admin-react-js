import FuseScrollbars from '@fuse/core/FuseScrollbars';
import { styled } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import { Typography, Pagination } from '@mui/material';
import withReducer from 'app/store/withReducer';
import React, { memo, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import NotificationCard from './NotificationCard';
import reducer from './store';
import { closeNotificationPanel, selectNotificationPanelState, toggleNotificationPanel } from './store/stateSlice';
import apiService from 'src/app/services/apiService/apiService';
import FuseLoading from '@fuse/core/FuseLoading';
import i18n from 'src/i18n';
import en from "../../../common/i18n/en"
import hi from "../../../common/i18n/hi"
import { useTranslation } from 'react-i18next';
import AppConfig from 'src/utils/appConfig';
import { echo } from 'src/app/services/pusher/pusher';

i18n.addResourceBundle("en", "common", en)
i18n.addResourceBundle("tr", "common", hi)

const StyledSwipeableDrawer = styled(SwipeableDrawer)(({ theme }) => ({
  '& .MuiDrawer-paper': {
    backgroundColor: theme.palette.background.default,
    width: 400,
  },
}));

function NotificationPanel() {
  const { t } = useTranslation("common")
  const dispatch = useDispatch();
  const state = useSelector(selectNotificationPanelState);
  const [loading, setloading] = useState(false)
  const [page, setPage] = useState(1)
  const [totalPage, setTotalPage] = useState(1)
  const [notifications, setNotifications] = useState([])
  const accessToken = localStorage.getItem(AppConfig.localAppKey)

  function handleClose() {
    dispatch(closeNotificationPanel());
  }

  function notificationListner() {
    const channel = echo.channel(`notificationCount`)
    channel.listen("notificationCountEvent", (ev) => {
      if (ev) {
        getNotifications()
        console.log("Notification listner -->", ev)
      }
    })
  }

  function getNotifications() {
    setloading(true)
    apiService.getNotificationList(page).then(res => {
      if (res?.code == 200) {
        const temp = []
        res?.data?.data?.forEach(item => {
          temp.push({ ...item, data: item?.data ? JSON.parse(item?.data) : null })
        })
        setTotalPage(res?.data?.last_page)
        setNotifications(temp)
        localStorage.setItem("notificationCount", res?.notification_count || 0)
      }
    }).catch(error => console.log(error)).finally(() => setloading(false))
  }

  useEffect(() => {
    if (accessToken) {
      getNotifications()
      notificationListner()
    }
  }, [page])

  function handleChangePage(ev, value) {
    setPage(value);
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
                  <Typography className="text-28 font-semibold leading-none">
                    {t("NOTIFICATIONS")}
                  </Typography>
                </div>
                {notifications?.map((item) => (
                  <NotificationCard
                    t={t}
                    key={item?.id}
                    className="mb-16"
                    item={item}
                    notifications={notifications}
                    setNotifications={setNotifications}
                  />
                ))}
              </div>

              {totalPage > 1 && (
                <div className='flex justify-center mt-5 mb-10'>
                  <Pagination count={totalPage} page={page} onChange={handleChangePage} />
                </div>
              )}
            </FuseScrollbars>
          ) : (
            <div className="flex flex-1 items-center justify-center p-16">
              <Typography className="text-24 text-center" color="text.secondary">
                {t("NONOTIFICATIONS")}
              </Typography>
            </div>
          )}
        </React.Fragment>
      )}
    </StyledSwipeableDrawer>
  );
}

export default withReducer('notificationPanel', reducer)(memo(NotificationPanel));
