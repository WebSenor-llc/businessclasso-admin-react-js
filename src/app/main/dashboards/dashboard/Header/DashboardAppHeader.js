import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import _ from '@lodash';
import Button from '@mui/material/Button';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import { selectUser } from 'app/store/userSlice';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import hasActionPermission from 'src/utils/hasActionPermission';

function DashboardAppHeader(props) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(selectUser);
  const { t } = useTranslation('dashboard');
  const allPermissions = useSelector(({ auth }) => auth?.permissions)
  const [selectedProject, setSelectedProject] = useState({
    id: 1,
    menuEl: null,
  });


  function handleChangeProject(id) {
    setSelectedProject({
      id,
      menuEl: null,
    });
  }

  function handleOpenProjectMenu(event) {
    setSelectedProject({
      id: selectedProject.id,
      menuEl: event.currentTarget,
    });
  }

  function handleCloseProjectMenu() {
    setSelectedProject({
      id: selectedProject.id,
      menuEl: null,
    });
  }



  return (
    <div className="flex flex-col w-full px-24 sm:px-32">
      <div className="flex flex-col sm:flex-row flex-auto sm:items-center min-w-0 my-32 sm:my-48">
        <div className="flex flex-auto items-center min-w-0">
          <Avatar className="flex-0 w-64 h-64 uppercase" alt="user photo" src={user?.data?.photoURL}>
            {user?.data?.displayName[0]}
          </Avatar>
          <div className="flex flex-col min-w-0 mx-16">
            <Typography className="text-2xl md:text-5xl font-semibold tracking-tight leading-7 md:leading-snug truncate capitalize">
              {`${t('WELCOMEBACK')}, ${user.data.displayName}!`}
            </Typography>
          </div>
        </div>
        {hasActionPermission("admin_chats_read", allPermissions) ? (
          <div className="flex items-center mt-24 sm:mt-0 sm:mx-8 space-x-12">
            <Button
              className="whitespace-nowrap"
              variant="contained"
              color="primary"
              onClick={() => { navigate('apps/chat') }}
              startIcon={<FuseSvgIcon size={20}>heroicons-solid:mail</FuseSvgIcon>}
            >
              My Chats
            </Button>
          </div>
        ) : ""}
      </div>
    </div>
  );
}

export default DashboardAppHeader;
