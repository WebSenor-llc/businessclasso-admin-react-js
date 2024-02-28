import FuseScrollbars from '@fuse/core/FuseScrollbars';
import Input from '@mui/material/Input';
import List from '@mui/material/List';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { motion } from 'framer-motion';
import { useContext, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import clsx from 'clsx';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import Box from '@mui/material/Box';
import { lighten } from '@mui/material/styles';
import ContactListItem from './ContactListItem';
import ContactAvatar from '../../ContactAvatar';
import { ChatAppContext } from '../../ChatApp';
import apiService from 'src/app/services/apiService/apiService';
import FuseLoading from '@fuse/core/FuseLoading';
import { Tab, Tabs } from '@mui/material';
import FuseUtils from '@fuse/utils/FuseUtils';
import FuseNoDataFound from '@fuse/core/FuseNoDataFound/FuseNoDataFound';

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

function MainSidebar({ t }) {
  const [loading, setLoading] = useState(false)
  const [searchText, setSearchText] = useState('');
  const { user } = useSelector((state) => state.auth)
  const { setUserSidebarOpen } = useContext(ChatAppContext);
  const [adDesignList, setAdDesignList] = useState([])
  const [printRequestList, setPrintRequestList] = useState([])
  const [supportChatList, setSupportChatList] = useState([])
  const [tabValue, setTabValue] = useState(0);

  const getChatListData = () => {
    setLoading(true)
    apiService.getConversations().then(res => {
      if (res?.data) {
        const tempAdDesign = []
        const tempPrintRequest = []
        const tempSupportChat = []
        res?.data?.forEach((item) => {
          if (item?.session?.type == 'printing_request') {
            tempPrintRequest.push(item)
          } else if (item?.session?.type == 'ads_design_request') {
            tempAdDesign.push(item)
          } else {
            tempSupportChat.push(item)
          }
        })
        setAdDesignList(tempAdDesign)
        setPrintRequestList(tempPrintRequest)
        setSupportChatList(tempSupportChat)
      }
    }).catch(error => console.log(error)).finally(() => setLoading(false))
  }

  useEffect(() => {
    getChatListData()
  }, [])

  function handleSearchText(event) {
    setSearchText(event.target.value);
  }

  const filteredAdDesignList = useMemo(() => {
    return adDesignList?.filter(contact =>
      contact?.name?.toLowerCase().includes(searchText?.toLowerCase())
    )
  }, [searchText, adDesignList])

  const filteredPrintRequestList = useMemo(() => {
    return printRequestList?.filter(contact =>
      contact?.name?.toLowerCase().includes(searchText?.toLocaleLowerCase())
    )
  })

  const filteredSupportChatList = useMemo(() => {
    return supportChatList?.filter(contact =>
      contact?.name?.toLowerCase().includes(searchText?.toLocaleLowerCase())
    )
  })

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
                placeholder={t("SEARCHORSTART")}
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
              <Tabs
                value={tabValue}
                onChange={(event, value) => {
                  setTabValue(value)
                  setSearchText("")
                }}
                indicatorColor="secondary"
                textColor="secondary"
                variant="scrollable"
                scrollButtons="auto"
                classes={{ root: "w-full h-64 border-b-1" }}
              >
                <Tab className="h-64" label={t("REQUESTEDADSDESIGN")} />
                <Tab className="h-64" label={t("PRINTINGREQUEST")} />
                <Tab className="h-64" label={t("SUPPORT")} />
              </Tabs>
            </motion.div>
            <motion.div
              className="flex flex-col shrink-0"
              variants={container}
              initial="hidden"
              animate="show"
            >
              {tabValue == 0 && (
                filteredAdDesignList?.length ? filteredAdDesignList?.map((contact, index) => (
                  <motion.div variants={item} key={index}>
                    <div className={clsx(filteredAdDesignList?.length !== index + 1 && 'border-b-1')}>
                      <ContactListItem chat contact={contact} />
                    </div>
                  </motion.div>
                )) : <FuseNoDataFound title={t("CHATS")} />
              )}
              {tabValue == 1 && (
                filteredPrintRequestList?.length > 0 ? filteredPrintRequestList?.map((contact, index) => (
                  <motion.div variants={item} key={index}>
                    <div className={clsx(filteredPrintRequestList?.length !== index + 1 && 'border-b-1')}>
                      <ContactListItem chat contact={contact} />
                    </div>
                  </motion.div>
                )) : <FuseNoDataFound title={t("CHATS")} />
              )}
              {tabValue == 1 && (
                filteredSupportChatList?.length > 0 ? filteredSupportChatList?.map((contact, index) => (
                  <motion.div variants={item} key={index}>
                    <div className={clsx(filteredSupportChatList?.length !== index + 1 && 'border-b-1')}>
                      <ContactListItem chat contact={contact} />
                    </div>
                  </motion.div>
                )) : <FuseNoDataFound title={t("CHATS")} />
              )}
            </motion.div>
          </List>
        </FuseScrollbars>
      )}
    </div>
  );
}

export default MainSidebar;
