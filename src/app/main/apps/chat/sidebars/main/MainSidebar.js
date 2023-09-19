import FuseScrollbars from '@fuse/core/FuseScrollbars';
import Input from '@mui/material/Input';
import List from '@mui/material/List';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { motion } from 'framer-motion';
import { useContext, useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import clsx from 'clsx';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import Box from '@mui/material/Box';
import { lighten } from '@mui/material/styles';
import ContactListItem from './ContactListItem';
import { selectChats } from '../../store/chatsSlice';
import ContactAvatar from '../../ContactAvatar';
import MainSidebarMoreMenu from './MainSidebarMoreMenu';
import { ChatAppContext } from '../../ChatApp';
import apiService from 'src/app/services/apiService/apiService';
import FuseLoading from '@fuse/core/FuseLoading';

const container = {
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

function MainSidebar() {
  const [chatList, setChatList] = useState([])
  const [loading, setLoading] = useState(false)
  const [searchText, setSearchText] = useState('');
  const { user } = useSelector((state) => state.auth)
  const { setUserSidebarOpen } = useContext(ChatAppContext);

  const getChatListData = () => {
    setLoading(true)
    apiService.getConversations().then(res => {
      if (res?.data) {
        setChatList(res?.data)
      }
    })
      .catch(error => console.log(error))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    getChatListData()
  }, [])

  function handleSearchText(event) {
    setSearchText(event.target.value);
  }

  return (
    <div className="flex flex-col flex-auto h-full">
      <Box
        className="py-16 px-32 border-b-1"
        sx={{
          backgroundColor: (theme) =>
            theme.palette.mode === 'light'
              ? lighten(theme.palette.background.default, 0.4)
              : lighten(theme.palette.background.default, 0.02),
        }}
      >
        <div className="flex justify-between items-center mb-16">
          {user && (
            <div
              className="flex items-center cursor-pointer"
              onClick={() => setUserSidebarOpen(true)}
              onKeyDown={() => setUserSidebarOpen(true)}
              role="button"
              tabIndex={0}
            >
              <ContactAvatar myself className="relative" contact={user} />
              <Typography className="mx-16 font-medium capitalize">{user?.data?.displayName}</Typography>
            </div>
          )}
        </div>

        {useMemo(
          () => (
            <Paper className="flex p-4 items-center w-full px-16 py-4 border-1 h-40 rounded-full shadow-none">
              <FuseSvgIcon color="action" size={20}>
                heroicons-solid:search
              </FuseSvgIcon>

              <Input
                placeholder="Search or start new chat"
                className="flex flex-1 px-8"
                disableUnderline
                fullWidth
                value={searchText}
                inputProps={{
                  'aria-label': 'Search',
                }}
                onChange={handleSearchText}
              />
            </Paper>
          ),
          [searchText]
        )}
      </Box>

      {loading ? (
        <FuseLoading />
      ) : (
        <FuseScrollbars className="overflow-y-auto flex-1">
          <List className="w-full">
            <motion.div
              className="flex flex-col shrink-0"
              variants={container}
              initial="hidden"
              animate="show"
            >
              {chatList?.length > 0 && (
                <motion.div variants={item}>
                  <Typography className="font-medium text-20 px-32 py-24" color="secondary.main">
                    Chats
                  </Typography>
                </motion.div>
              )}

              {chatList?.map((contact, index) => (
                  <motion.div variants={item} key={index}>
                    <div className={clsx(chatList.length !== index + 1 && 'border-b-1')}>
                      <ContactListItem
                        chat
                        contact={contact}
                        // onContactClick={(contactId) => dispatch(getChat(contactId))}
                      />
                    </div>
                  </motion.div>
                ))}
            </motion.div>
          </List>
        </FuseScrollbars >
      )}
    </div >
  );
}

export default MainSidebar;
