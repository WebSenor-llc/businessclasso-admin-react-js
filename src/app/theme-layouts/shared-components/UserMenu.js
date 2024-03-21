import Avatar from '@mui/material/Avatar';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import MenuItem from '@mui/material/MenuItem';
import Popover from '@mui/material/Popover';
import Typography from '@mui/material/Typography';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link, NavLink } from 'react-router-dom';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import { selectUser } from 'app/store/userSlice';
import JwtService from 'src/app/services/jwtService';
import store from 'app/store/index';
import { showMessage } from 'app/store/fuse/messageSlice';
import SignOutPage from 'src/app/main/sign-out/SignOutPage';
import i18n from 'src/i18n';
import en from "../../common/i18n/en"
import hi from "../../common/i18n/hi"
import { useTranslation } from 'react-i18next';
import apiService from 'src/app/services/apiService/apiService';

i18n.addResourceBundle("en", "common", en)
i18n.addResourceBundle("tr", "common", hi)

function UserMenu() {
  const { t } = useTranslation("common")
  const user = useSelector(selectUser);
  const { userConfig } = store.getState()
  const [signOut, setSignOut] = useState(false);
  const [userMenu, setUserMenu] = useState(null);

  const userMenuClick = (event) => {
    setUserMenu(event.currentTarget);
  };

  const userMenuClose = () => {
    setUserMenu(null);
  };

  function handleUnsubscribeTopic() {
    const topic1 = `${userConfig?.data?.mode}_user_id_${user?.data?.id}`
    const topic2 = `${userConfig?.data?.mode}_businessclasso`
    const token = localStorage.getItem("FcmToken")

    const _payload = new FormData()
    _payload.append("topic[0]", topic1)
    _payload.append("topic[1]", topic2)
    _payload.append("token", token)

    if (token) {
      apiService.notificationUnsubscribe(_payload).then(res => {
      }).catch(error => console.log(error))
    }
  }

  function handleLogout() {
    handleUnsubscribeTopic()
    setSignOut(true);
    setTimeout(() => {
      JwtService.logout();
      userMenuClose();
    }, 2000);
  }

  return (
    <>
      <SignOutPage signOut={signOut} />
      <div
        className="min-h-40 min-w-40 px-10 md:px-16 py-0 md:py-6 flex cursor-pointer"
        onClick={userMenuClick}
        color="inherit"
      >
        <div className="hidden md:flex flex-col mx-4 items-end">
          <Typography component="span" className="font-semibold flex capitalize">
            {user.data.displayName}
          </Typography>
          <Typography className="text-11 font-medium capitalize" color="text.secondary">
            {user.role.toString()}
            {(!user.role || (Array.isArray(user.role) && user.role.length === 0)) && 'Guest'}
          </Typography>
        </div>

        <Avatar className="md:mx-4" src={user?.data?.photoURL} />
      </div>

      <Popover
        open={Boolean(userMenu)}
        anchorEl={userMenu}
        onClose={userMenuClose}
        anchorOrigin={{
          vertical: 'bottom',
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
        {!user.role || user.role.length === 0 ? (
          <>
            <MenuItem component={Link} to="/sign-in" role="button">
              <ListItemIcon className="min-w-40">
                <FuseSvgIcon>heroicons-outline:lock-closed</FuseSvgIcon>
              </ListItemIcon>
              <ListItemText primary="Sign In" />
            </MenuItem>
            <MenuItem component={Link} to="/sign-up" role="button">
              <ListItemIcon className="min-w-40">
                <FuseSvgIcon>heroicons-outline:user-add </FuseSvgIcon>
              </ListItemIcon>
              <ListItemText primary="Sign up" />
            </MenuItem>
          </>
        ) : (
          <>
            <MenuItem component={Link} to={`apps/update-admin-role/${user?.data?.id}`} onClick={userMenuClose} role="button">
              <ListItemIcon className="min-w-40">
                <FuseSvgIcon>heroicons-outline:user-circle</FuseSvgIcon>
              </ListItemIcon>
              <ListItemText primary={t("MYPROFILE")} />
            </MenuItem>
            <MenuItem
              component={NavLink}
              onClick={handleLogout}
            >
              <ListItemIcon className="min-w-40">
                <FuseSvgIcon>heroicons-outline:logout</FuseSvgIcon>
              </ListItemIcon>
              <ListItemText primary={t("SIGNOUT")} />
            </MenuItem>
          </>
        )}
      </Popover>
    </>
  );
}

export default UserMenu;
