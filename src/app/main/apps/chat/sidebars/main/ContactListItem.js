import { styled } from '@mui/material/styles';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';
import format from 'date-fns/format';
import { Box } from '@mui/system';
import { useNavigate, useParams } from 'react-router-dom';
import FuseSvgIcon from '@fuse/core/FuseSvgIcon';
import ContactAvatar from '../../ContactAvatar';

const StyledListItem = styled(ListItem)(({ theme, active }) => ({
  '&.active': {
    backgroundColor: theme.palette.background.default,
  },
}));

function ContactListItem(props) {
  const { contact } = props;
  const navigate = useNavigate()
  const routeParams = useParams();

  const handleClickOnContact = async (contact) => {
    await new Promise((resolve) => {
      localStorage.setItem("activeContactData", JSON.stringify(contact))
      resolve()
    })
    navigate(`/apps/chat/${contact?.session?.uuid}`)
  }

  return (
    <StyledListItem
      button
      className="px-32 py-12 min-h-80"
      active={routeParams?.id === contact?.id ? 1 : 0}
      end
      activeClassName="active"
      onClick={() => handleClickOnContact(contact)}
    >
      <ContactAvatar contact={contact} />

      <ListItemText
        classes={{
          root: 'min-w-px px-16',
          primary: 'font-medium text-14 capitalize',
          secondary: 'truncate',
        }}
        primary={contact?.name + ` #${contact?.session?.item_id}`}
        // secondary={contact?.email}
      />

      {/* {contact?.contactId && ( */}
      <div className="flex flex-col justify-center items-end">
        {/* {contact?.lastMessageAt && ( */}
        {/* <Typography
          className="whitespace-nowrap mb-8 font-medium text-12"
          color="text.secondary"
        >
          {format(new Date(), 'PP')}
        </Typography> */}
        {/* )} */}
        <div className="items-center">
          {contact?.muted && (
            <FuseSvgIcon size={20} color="disabled">
              heroicons-solid:volume-off
            </FuseSvgIcon>
          )}
          {Boolean(contact?.session?.unreadCount) && (
            <Box
              sx={{
                backgroundColor: 'secondary.main',
                color: 'secondary.contrastText',
              }}
              className="flex items-center justify-center min-w-20 h-20 rounded-full font-medium text-10 text-center"
            >
              {contact?.session?.unreadCount}
            </Box>
          )}
        </div>
      </div>
      {/* )} */}

    </StyledListItem>
  );
}

export default ContactListItem;
