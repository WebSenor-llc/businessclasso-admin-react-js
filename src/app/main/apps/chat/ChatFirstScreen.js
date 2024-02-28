import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import { useContext } from 'react';
import { ChatAppContext } from './ChatApp';
import { useTranslation } from 'react-i18next';

const ChatFirstScreen = () => {
  const { t } = useTranslation("chat")
  const { setMainSidebarOpen } = useContext(ChatAppContext);

  return (
    <div className="flex flex-col flex-1 items-center justify-center w-full p-24">
      <FuseSvgIcon className="icon-size-128 mb-16" color="disabled">
        heroicons-outline:chat
      </FuseSvgIcon>
      <Typography
        className="hidden md:flex text-20 font-semibold tracking-tight text-secondary"
        color="text.secondary"
      >
        {t("SELECTCONVERSATION")}
      </Typography>
      <Button
        variant="contained"

        className="flex md:hidden primary-color"
        onClick={() => setMainSidebarOpen(true)}
      >
        {t("SELECTCONVERSATION")}
      </Button>
    </div>
  );
};

export default ChatFirstScreen;
