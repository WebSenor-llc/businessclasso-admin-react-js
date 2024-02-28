import { Typography } from "@mui/material"
import { useEffect, useState } from "react"
import clsx from "clsx"
import apiService from "src/app/services/apiService/apiService"
import store from "app/store/index"
import { showMessage } from "app/store/fuse/messageSlice"
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { MenuItem, Popover } from "@mui/material"
import dayjs from "dayjs"

function OrderFormMessage({ t, data, user }) {
    const [orders, setOrders] = useState([])
    const { userConfig } = store.getState()
    const [anchorEl, setAnchorEl] = useState(null)
    const openMenu = Boolean(anchorEl);
    const popoverId = openMenu ? 'simple-popover' : undefined;
    const [isDeletable, setIsDeletable] = useState(false)

    useEffect(() => {
        if (data?.message) {
            const parsed = JSON.parse(data?.message)
            setOrders(parsed)

            const currentTime = dayjs()
            const createdAt = dayjs(data?.createdAt)
            const differenceInHours = currentTime?.diff(createdAt, 'hour')
            if (differenceInHours < userConfig?.data?.chat_delete_time_in_hour) {
                setIsDeletable(true)
            }
        }
    }, [])

    function handleOpenMenu(event) {
        setAnchorEl(event.currentTarget)
    }

    function handleDeleteChat() {
        apiService.deleteMessage(data?.message_id).then(res => {
            if (res?.code == 200) {
                setAnchorEl(null)
                store.dispatch(showMessage({ message: res?.message, variant: 'success' }))
            }
        }).catch(error => console.log(error))
    }

    return (
        <div className="group relative">
            <div className="table-responsive bg-white text-black">
                <Typography className="font-semibold py-10 border-b-1 text-center">
                    {data?.message_type == 'order_form' ? t("ORDERFORM") : t("ENQUIRYFORM")}
                </Typography>
                <table className="simple">
                    <thead>
                        <tr>
                            <th>
                                <Typography className="font-semibold">{t("SRNO")}</Typography>
                            </th>
                            <th>
                                <Typography className="font-semibold">{t("PRODUCT")}</Typography>
                            </th>
                            <th>
                                <Typography className="font-semibold">{t("QUANTITY")}</Typography>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders?.map((order, index) => (
                            <tr key={index}>
                                <td>
                                    <Typography className="truncate">{index + 1}</Typography>
                                </td>
                                <td>
                                    <Typography className="truncate">{order?.product_name}</Typography>
                                </td>
                                <td align="center">
                                    <span className="truncate">{order?.quantity}</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {isDeletable && (
                <div
                    aria-describedby={popoverId}
                    onClick={handleOpenMenu}
                    className={clsx("absolute top-[5px] cursor-pointer hidden group-hover:block",
                        data?.user?._id == user?.data?.id ? "left-[1px]" : "right-[5px]"
                    )}>
                    <KeyboardArrowDownIcon sx={{ color: 'black' }} />
                </div>
            )}
            <Popover
                id={popoverId}
                open={openMenu}
                anchorEl={anchorEl}
                onClose={() => setAnchorEl(null)}
                anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'left',
                }}
            >
                <div className="p-5">
                    <MenuItem onClick={handleDeleteChat}> {t("DELETE")} </MenuItem>
                </div>
            </Popover>
        </div>
    )
}

export default OrderFormMessage