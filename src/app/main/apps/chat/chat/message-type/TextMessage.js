import clsx from "clsx"
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { MenuItem, Popover } from "@mui/material"
import { useState } from "react";
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice";
import apiService from "src/app/services/apiService/apiService";

function TextMessage({ t, data, user }) {
    const [anchorEl, setAnchorEl] = useState(null)
    const openMenu = Boolean(anchorEl);
    const popoverId = openMenu ? 'simple-popover' : undefined;

    function handleOpenMenu(event) {
        setAnchorEl(event.currentTarget)
    }

    function handleCopyText() {
        navigator.clipboard.writeText(data?.message)
        setAnchorEl(null)
        store.dispatch(showMessage({ message: t("TEXTCOPIED") }))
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
        <div className={clsx("group leading-tight whitespace-pre-wrap px-12 relative",
            data?.user?._id == user?.data?.id ? "hover:pl-[22px]" : "hover:pr-[22px]"
        )}>
            {data?.message}
            <div
                aria-describedby={popoverId}
                onClick={handleOpenMenu}
                className={clsx("absolute -top-[50%] cursor-pointer hidden group-hover:block",
                    data?.user?._id == user?.data?.id ? "left-[1px]" : "right-[5px]"
                )}>
                <KeyboardArrowDownIcon />
            </div>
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
                    <MenuItem onClick={handleDeleteChat}> {t('DELETE')} </MenuItem>
                    <MenuItem onClick={handleCopyText}> {t("COPYTEXT")} </MenuItem>
                </div>
            </Popover>
        </div>
    )
}

export default TextMessage