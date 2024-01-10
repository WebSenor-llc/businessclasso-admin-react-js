import FuseLoading from '@fuse/core/FuseLoading';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import InputBase from '@mui/material/InputBase';
import Paper from '@mui/material/Paper';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { lighten, styled } from '@mui/material/styles';
import clsx from 'clsx';
import dayjs from 'dayjs';
import { useContext, useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import apiService from 'src/app/services/apiService/apiService';
import { echo } from 'src/app/services/pusher/pusher';
import { ChatAppContext } from '../ChatApp';
import ContactAvatar from '../ContactAvatar';
import ChatFileUpload from './actions/file-upload/ChatFileUpload';
import ChatSpeedDial from './actions/speed-dial/ChatSpeedDial';
import ImageVideoMessage from './message-type/ImageVideoMessage';
import OrderFormMessage from './message-type/OrderFormMessage';
import TextMessage from './message-type/TextMessage';

const StyledMessageRow = styled('div')(({ theme, contentType, messageType }) => ({
  '&.contact': {
    '& .bubble': {
      backgroundColor: (contentType == 'text' && messageType != 'order_form' && messageType != 'enquiry_form') ? theme.palette.secondary.light : '',
      color: theme.palette.secondary.contrastText,
      borderTopLeftRadius: 5,
      borderBottomLeftRadius: 5,
      borderTopRightRadius: 5,
      borderBottomRightRadius: 5,
      '& .time': {
        marginLeft: 12,
      },
    },
    '&.first-of-group': {
      '& .bubble': {
        borderTopLeftRadius: 5,
      },
    },
    '&.last-of-group': {
      '& .bubble': {
        borderBottomLeftRadius: 5,
      },
    },
  },
  '&.me': {
    paddingLeft: 40,

    '& .bubble': {
      marginLeft: 'auto',
      backgroundColor: (contentType == 'text' && messageType != 'order_form' && messageType != 'enquiry_form') ? theme.palette.primary.light : '',
      color: theme.palette.primary.contrastText,
      borderTopLeftRadius: 5,
      borderBottomLeftRadius: 5,
      borderTopRightRadius: 5,
      borderBottomRightRadius: 5,
      '& .time': {
        justifyContent: 'flex-end',
        right: 0,
        marginRight: 12,
      },
    },
    '&.first-of-group': {
      '& .bubble': {
        borderTopRightRadius: 5,
      },
    },

    '&.last-of-group': {
      '& .bubble': {
        borderBottomRightRadius: 5,
      },
    },
  },
  '&.contact + .me, &.me + .contact': {
    paddingTop: 20,
    marginTop: 20,
  },
  '&.first-of-group': {
    '& .bubble': {
      borderTopLeftRadius: 20,
      paddingTop: 13,
    },
  },
  '&.last-of-group': {
    '& .bubble': {
      borderBottomLeftRadius: 20,
      paddingBottom: 13,
      '& .time': {
        display: 'flex',
      },
    },
  },
}));

function Chat(props) {
  const chatRef = useRef(null);
  const routeParams = useParams();
  const contactId = routeParams.id;
  const [chats, setChats] = useState([])
  const [loading, setLoading] = useState(false)
  const [messageText, setMessageText] = useState('');
  const { user } = useSelector((state) => state.auth)
  const [isChatSending, setIsChatSending] = useState(false)
  const [activeContactData, setActiveContactData] = useState(null)
  const [selectedFile, setSelectedFile] = useState(null)
  const [showFileUploadDrawer, setShowFileUploadDrawer] = useState(false)
  const { setMainSidebarOpen, setContactSidebarOpen } = useContext(ChatAppContext);
  const [dayFormatter, setDayFormatter] = useState(new Map());
  
  const getChatData = () => {
    setLoading(true)
    apiService.getChatsById(contactId).then(res => {
      if (res?.data) {
        setChats(res?.data)
        dayDisplayFormattor(res?.data);
      }
    }).catch(error => console.log(error)).finally(() => setLoading(false))
  }

  const messageListner = (activeRoom) => {
    const channel1 = echo.channel(`Chat.${activeRoom?.session?.id}`)
    channel1.listen('ChatEvent', (data) => {
      if (data) {
        if (activeRoom?.session?.id == data?.data?.session_id) {
          setChats((prev) => [...prev, data?.data])
        }
      }
    })
    return () => {
      channel1.stopListening("ChatEvent")
    }
  }

  const deleteMessageListner = () => {
    const channel = echo.channel("deleteChat")
    channel.listen("deleteChatEvent", (data) => {
      if (data) {
        getChatData()
      }
    })
    return () => {
      channel.stopListening("deleteChatEvent")
    }
  }

  useEffect(() => {
    if (localStorage.getItem("activeContactData")) {
      const parsed = JSON.parse(localStorage.getItem("activeContactData"))
      setActiveContactData(parsed)
      messageListner(parsed)
      deleteMessageListner()
    }
    getChatData()
  }, [contactId])

  function focusOnLastMessage() {
    const chatContainer = document.getElementById('chat-container');
    if (chatContainer) {
      chatContainer.scrollTop = chatContainer.scrollHeight;
    }
  }

  useEffect(() => {
    if (chats) {
      setTimeout(scrollToBottom);
      focusOnLastMessage()
    }
  }, [chats]);

  function scrollToBottom() {
    if (!chatRef.current) {
      return;
    }
    chatRef.current.scrollTo({
      top: chatRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }

  function onInputChange(ev) {
    setMessageText(ev.target.value);
  }

  function onMessageSubmit(ev) {
    ev.preventDefault();
    if (messageText === '') {
      return;
    }
    if (!isChatSending) {
      setIsChatSending(true)
      const _form = new FormData()
      _form.append('content', messageText)
      _form.append('to_user', activeContactData?.id)
      _form.append("content_type", "text")
      apiService.sendChat(activeContactData?.session?.id, _form).then(res => {
        if (res?.data) {
          setMessageText('')
        }
      }).catch(error => console.log(error)).finally(() => setIsChatSending(false))
    }
  }

  function dayDisplayFormattor(data) {
    const dayDisplayDate = new Map();
    for (let i = 0; i < data?.length; i++) {
      const day = getDays(data?.[i]?.createdAt);
      if (!dayDisplayDate.has(day)) {
        dayDisplayDate.set(day, i);
      }
    }
    setDayFormatter(dayDisplayDate);
  }

  function getDays(date) {
    const dateIsValid = dayjs(date).isValid();
    if (dateIsValid) {
      const isToday = dayjs(date).isBetween(
        dayjs().startOf('day'),
        dayjs().endOf('day'),
      );
      if (isToday) return 'Today';
      const dateInThisWeek = dayjs(date).isBetween(
        dayjs().startOf('week'),
        dayjs().endOf('week'),
      );
      if (dateInThisWeek) return dayjs(date).format('DD-MM-YYYY');
      return dayjs(date).format('DD-MM-YYYY');
    }
    return date;
  }

  function renderMessageDate(item) {
    let date
    const messageDate = dayjs(item?.createdAt)
    const currentDate = dayjs()
    if (messageDate.isSame(currentDate, "day")) {
      date = "Today " + messageDate.format("HH:mm A")
    } else {
      const yesterdayDate = currentDate.subtract(1, 'day');
      if (messageDate.isSame(yesterdayDate, 'day')) {
        date = "Yesterday " + messageDate.format("HH:mm A")
      } else {
        date = messageDate.format("DD-MM-YYYY HH:mm A")
      }
    }
    return date
  }

  document.addEventListener("play", function (e) {
    var videos = document.getElementsByTagName("video")
    for (var i = 0, len = videos?.length; i < len; i++) {
      if (videos?.[i] !== e.target) {
        videos?.[i].pause()
      }
    }
  }, true)

  return (
    <>
      <Box
        className="w-full border-b-1"
        sx={{
          backgroundColor: (theme) =>
            theme.palette.mode === 'light'
              ? lighten(theme.palette.background.default, 0.4)
              : lighten(theme.palette.background.default, 0.02),
        }}
      >
        <Toolbar className="flex items-center justify-between px-16 w-full">
          <div className="flex items-center">
            <IconButton
              aria-label="Open drawer"
              onClick={() => setMainSidebarOpen(true)}
              className="flex lg:hidden"
              size="large"
            >
              <FuseSvgIcon>heroicons-outline:chat</FuseSvgIcon>
            </IconButton>
            <div
              className="flex items-center cursor-pointer"
              onClick={() => {
                setContactSidebarOpen(true);
              }}
              onKeyDown={() => setContactSidebarOpen(true)}
              role="button"
              tabIndex={0}
            >
              <ContactAvatar className="relative mx-8" contact={activeContactData} />
              <div className="px-4">
                <Typography color="inherit" className="text-16 font-semibold capitalize">
                  {activeContactData?.name}
                </Typography>
              </div>
            </div>
          </div>
        </Toolbar>
      </Box>

      <div className="flex flex-auto h-full min-h-0 w-full">
        <div className={clsx('flex flex-1 z-10 flex-col relative pb-[5rem]', props.className)}>
          {loading ? (
            <FuseLoading />
          ) : showFileUploadDrawer ? (
            <ChatFileUpload
              file={selectedFile}
              setShow={setShowFileUploadDrawer}
              activeContactData={activeContactData}
            />
          ) : (
            <div ref={chatRef} className="flex flex-1 flex-col overflow-y-auto" id="chat-container">
              {chats?.length > 0 && (
                <div className="flex flex-col pt-16 px-16 pb-40">
                  {chats?.map((item, i) => {
                    if (!dayFormatter.has(getDays(item?.createdAt))) {
                      dayFormatter.set(getDays(item?.createdAt), dayFormatter.size);
                      dayFormatter.set(getDays(item?.createdAt), i);
                    }
                    return (
                      <StyledMessageRow
                        key={i}
                        contentType={item?.content_type}
                        messageType={item?.message_type}
                        className={clsx(
                          'flex flex-col grow-0 shrink-0 items-start justify-end relative px-16 pb-4',
                          item?.user?._id == user?.data?.id ? "me" : "contact"
                        )}
                      >
                        {dayFormatter.get(getDays(item?.createdAt)) == i && <Typography className='text-center mx-auto text-[12px] font-medium bg-[#d0d0d0] rounded-[6px] py-[10px] px-[30px] my-[10px]'>{getDays(item?.createdAt)}</Typography>}
                        <div className="bubble flex relative items-center justify-center py-12 max-w-full">
                          {(item?.content_type == 'text' && item?.message_type != 'order_form' && item?.message_type != 'enquiry_form') && (
                            <TextMessage data={item} user={user} />
                          )}

                          {(item?.content_type == 'image' || item?.content_type == 'video') && (
                            <ImageVideoMessage data={item} />
                          )}
                          {item?.content_type == 'text' && (item?.message_type == 'order_form' || item?.message_type == 'enquiry_form') && (
                            <OrderFormMessage data={item} user={user} />
                          )}
                        </div>
                        <Typography
                          className={clsx('w-full text-sm mb-5', item?.user?._id == user?.data?.id ? "flex justify-end" : "")}
                          color="text.secondary"
                        >
                          {/* {item?.send_at} */}
                          {renderMessageDate(item)}
                        </Typography>
                      </StyledMessageRow>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          <Paper
            square
            component="form"
            onSubmit={onMessageSubmit}
            className="absolute border-t-1 bottom-0 right-0 left-0 py-16 px-16"
            sx={{
              backgroundColor: (theme) =>
                theme.palette.mode === 'light'
                  ? lighten(theme.palette.background.default, 0.4)
                  : lighten(theme.palette.background.default, 0.02),
            }}
          >
            <div className="flex items-center relative">
              <ChatSpeedDial
                setShowFileUploadDrawer={setShowFileUploadDrawer}
                setSelectedFile={setSelectedFile}
              />

              <InputBase
                autoFocus={false}
                id="message-input"
                className="flex-1 flex grow shrink-0 h-44 mx-8 px-16 border-2 rounded-full"
                placeholder="Type your message"
                autoComplete={false}
                onChange={onInputChange}
                value={messageText}
                sx={{ backgroundColor: 'background.paper' }}
              />
              <IconButton
                disabled={(!messageText || isChatSending) ? true : false}
                className="disabled:opacity-30"
                type="submit"
                size="large"
              >
                <FuseSvgIcon className="rotate-90" color="action">
                  heroicons-outline:paper-airplane
                </FuseSvgIcon>
              </IconButton>
            </div>
          </Paper>
        </div>
      </div>
    </>
  );
}

export default Chat;
