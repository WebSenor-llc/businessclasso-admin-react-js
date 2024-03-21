import clsx from "clsx"
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom"
import FuseSvgIcon from "@fuse/core/FuseSvgIcon";
import { Snackbar, Card, Typography, IconButton } from "@mui/material";
import { setNotificationData, setShowNotification } from "./store/notificationSlice";
import notificationNavigate from "./theme-layouts/shared-components/notificationPanel/notificationNavigate";

function ForegroundNotification() {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const { showNotification, notificationData } = useSelector((state) => state?.notification)

    function handleClose() {
        dispatch(setNotificationData(null))
        dispatch(setShowNotification(false))
    }

    function handleClickOnNotification() {
        const route = notificationNavigate(notificationData?.action)
        if (route != "not-available") {
            navigate(`/apps/${route}`)
            handleClose()
        }
    }

    setTimeout(() => {
        handleClose()
    }, 5000)

    return (
        <Snackbar
            open={showNotification}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
            <Card
                className={clsx(
                    'flex relative rounded-16 p-20 min-h-64 w-[350px] max-w-[350px] shadow space-x-8 mb-16 cursor-pointer',
                )}
                onClick={handleClickOnNotification}
            >
                <img
                    className="shrink-0 w-[50px] h-[50px] mr-12 rounded-full overflow-hidden object-contain"
                    src={"assets/images/logo/Logo.png"}
                    alt="Notification"
                />

                <div className="flex flex-col flex-auto">
                    {notificationData?.title && (
                        <Typography className="font-semibold line-clamp-1">
                            {notificationData?.title}
                        </Typography>
                    )}

                    {notificationData?.message && (
                        <div className="line-clamp-2 mt-5">
                            {notificationData?.message}
                        </div>
                    )}
                </div>

                <IconButton
                    disableRipple
                    className="top-[10px] right-[10px] absolute p-8"
                    color="inherit"
                    size="small"
                    onClick={handleClose}
                >
                    <FuseSvgIcon size={16} className="opacity-75" color="inherit">
                        heroicons-solid:x
                    </FuseSvgIcon>
                </IconButton>
            </Card>
        </Snackbar>
    )
}

export default ForegroundNotification