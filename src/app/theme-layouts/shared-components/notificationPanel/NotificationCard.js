import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import clsx from 'clsx';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import NavLinkAdapter from '@fuse/core/NavLinkAdapter';
import dayjs from 'dayjs';
import store from 'app/store/index';
import apiService from 'src/app/services/apiService/apiService';
import { useState } from 'react';
import { setUser } from 'app/store/userSlice';

function NotificationCard(props) {
  const { user } = store.getState()
  const { item, className, notifications, setNotifications } = props;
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
        const tempUser = { ...user }
        tempUser.notificationCounts -= 1
        store.dispatch(setUser(tempUser))
        setNotifications(updatedNotifications)
      }
    }).catch(error => console.log(error)).finally(() => setUnreading(false))
  }

  return (
    <Card
      className={clsx(
        'flex relative w-full rounded-16 p-20 min-h-64 shadow space-x-8',
        variant === 'success' && 'bg-green-600 text-white',
        variant === 'info' && 'bg-blue-700 text-white',
        variant === 'error' && 'bg-red-600 text-white',
        variant === 'warning' && 'bg-orange-600 text-white',
        className
      )}
      elevation={0}
      component={item?.useRouter ? NavLinkAdapter : 'div'}
      to={item?.link || ''}
      role={item?.link && 'button'}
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
        className="shrink-0 w-32 h-32 mr-12 rounded-full overflow-hidden object-cover object-center"
        src={"assets/images/logo/Logo.png"}
        alt="Notification"
      />

      <div className="flex flex-col flex-auto">
        {item?.data?.title && <Typography className="font-semibold line-clamp-1">{item?.data?.title}</Typography>}

        {item?.data?.message && (
          <div className="line-clamp-2 mt-5">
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
            onClick={() => handleUnreadNotification(item?.id)}
          >
            Mark as unread
          </Button>
        )}
      </div>

      {/* <IconButton
        disableRipple
        className="top-0 right-0 absolute p-8"
        color="inherit"
        size="small"
        onClick={handleClose}
      >
        <FuseSvgIcon size={12} className="opacity-75" color="inherit">
          heroicons-solid:x
        </FuseSvgIcon>
      </IconButton> */}
      {item.children}
    </Card>
  );
}

export default NotificationCard;
