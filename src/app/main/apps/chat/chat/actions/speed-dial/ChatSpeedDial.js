import { useState } from 'react';
import { IconButton, ListItemIcon, ListItemText, MenuItem, Popover } from '@mui/material';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';

function ChatSpeedDial(props) {
    const [menu, setMenu] = useState(null);
    const { t, setSelectedFile, setShowFileUploadDrawer } = props

    const MenuClick = (event) => {
        setMenu(event.currentTarget);
    };

    const MenuClose = () => {
        setMenu(null);
    };

    const handleActionClick = (action) => {
        setMenu(null)
    }

    const handleFileChange = (e) => {
        setSelectedFile(e.target.files[0])
        setShowFileUploadDrawer(true)
        setMenu(null)
    }

    return (
        <div>
            <IconButton className="" size="large" onClick={MenuClick}>
                <FuseSvgIcon className="text-24" color="action">
                    heroicons-outline:paper-clip
                </FuseSvgIcon>
            </IconButton>
            <Popover
                open={Boolean(menu)}
                anchorEl={menu}
                onClose={MenuClose}
                anchorOrigin={{
                    vertical: 'top',
                    horizontal: 'center',
                }}
                transformOrigin={{
                    vertical: 'top',
                    horizontal: 'center',
                }}
                classes={{
                    paper: 'py-8',
                }}
            >
                <label htmlFor='file-upload'>
                    <MenuItem>
                        <input
                            id="file-upload"
                            className='hidden'
                            type="file"
                            onChange={handleFileChange}
                        />
                        <ListItemIcon>
                            <FuseSvgIcon className="text-24" color="action">
                                heroicons-outline:paper-clip
                            </FuseSvgIcon>
                        </ListItemIcon>
                        <ListItemText primary={t('SHAREFILE')} />
                    </MenuItem>
                </label>
            </Popover>
        </div>
    )
}

export default ChatSpeedDial