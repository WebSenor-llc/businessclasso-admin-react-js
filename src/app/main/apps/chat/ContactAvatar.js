import { styled } from '@mui/material/styles';
import Badge from '@mui/material/Badge';
import Avatar from '@mui/material/Avatar';
import _ from '@lodash';
import Statuses from './Statuses';

const StyledBadge = styled(Badge)(({ theme, ...props }) => ({
  width: 40,
  height: 40,
  fontSize: 20,
  '& .MuiAvatar-root': {
    fontSize: 'inherit',
    color: theme.palette.text.secondary,
    fontWeight: 600,
  },
  '& .MuiBadge-badge': {
    backgroundColor: props.statuscolor,
    boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
    '&::after': {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      borderRadius: '50%',
      content: '""',
    },
  },
}));

function ContactAvatar({ contact, className, myself }) {
  // const status = _.find(Statuses, { value: contact.status });
  return (
    <StyledBadge
      className={className}
      overlap="circular"
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      variant="dot"
      statuscolor={(contact?.online || myself) ? 'rgb(76, 175, 80)' : 'rgb(162,162,162)'}
    >
      <Avatar src={contact?.data?.photoURL || contact?.profile} alt={contact?.data?.displayName} className="w-full h-full">
        {(contact?.data?.photoURL || contact?.profile) || (contact?.data?.displayName[0] || contact?.name[0])}
      </Avatar>
    </StyledBadge>
  );
}

export default ContactAvatar;
