import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import clsx from 'clsx';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import dayjs from 'dayjs';
import apiService from 'src/app/services/apiService/apiService';
import { useState } from 'react';
import notificationNavigate from './notificationNavigate';
import { useNavigate } from "react-router-dom"
import { useDispatch } from 'react-redux';
import { toggleNotificationPanel } from './store/stateSlice';

function NotificationCard(props) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { t, item, className, notifications, setNotifications } = props;
  const variant = item?.variant || '';
  const [unreading, setUnreading] = useState(false)

  function handleUnreadNotification(id) {
    setUnreading(true)
    apiService.readNotificationById(id).then(res => {
      if (res?.code == 200) {
        const updatedNotifications = notifications?.map(elem => {
          if (elem?.id == id) {
            return {
              ...elem,
              read_at: Math.random() * 123
            }
          }
          return elem
        })
        let notificationCount = parseInt(localStorage.getItem("notificationCount"))
        notificationCount -= 1
        localStorage.setItem("notificationCount", notificationCount)
        window.dispatchEvent(new Event("localStorageUpdated"))
        setNotifications(updatedNotifications)
      }
    }).catch(error => console.log(error)).finally(() => setUnreading(false))
  }

  function handleClickOnNotification() {
    handleUnreadNotification(item?.id)
    const route = notificationNavigate(item?.data?.action)
    if (route != "not-available") {
      navigate(`/apps/${route}`)
    } else {
      console.log(item?.data?.action)
    }
    dispatch(toggleNotificationPanel())
  }

  return (
    <Card
      className={clsx(
        'flex relative w-full rounded-16 p-20 min-h-64 shadow space-x-8 cursor-pointer',
        variant === 'success' && 'bg-green-600 text-white',
        variant === 'info' && 'bg-blue-700 text-white',
        variant === 'error' && 'bg-red-600 text-white',
        variant === 'warning' && 'bg-orange-600 text-white',
        className
      )}
      elevation={0}
      onClick={() => handleClickOnNotification()}
    >
      {item?.icon && !item?.image && (
        <Box
          sx={{ backgroundColor: 'background.default' }}
          className="flex shrink-0 justify-center w-32 h-32 mr-12 rounded-full"
        >
          <FuseSvgIcon className="opacity-75" color="inherit">
            {item?.icon}
          </FuseSvgIcon>
        </Box>
      )}

      <img
        className="shrink-0 w-32 h-32 mr-12 rounded-full overflow-hidden object-contain object-center"
        src={"assets/images/logo/Logo.png"}
        alt="Notification"
      />

      <div className="flex flex-col flex-auto">
        {item?.data?.title && (
          <Typography className="font-semibold">
            {item?.data?.title}
          </Typography>
        )}

        {item?.data?.message && (
          <div className="mt-5">
            {item?.data?.message}
          </div>
        )}

        {item?.created_at && (
          <Typography className="mt-8 text-sm leading-none " color="text.secondary">
            {dayjs(item?.created_at).format("DD-MM-YYYY HH:mm A")}
          </Typography>
        )}

        {!item?.read_at && (
          <Button
            size="small"
            variant='text'
            color="secondary"
            className='w-fit mt-5 bg-transparent'
            disabled={Boolean(unreading)}
            onClick={(event) => {
              event.stopPropagation()
              handleUnreadNotification(item?.id)
            }}
          >
            {t("MARKASREAD")}
          </Button>
        )}
      </div>

      {item.children}
    </Card>
  );
}

export default NotificationCard;
