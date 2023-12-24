import { styled } from "@mui/material/styles";
import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";
import { useSelector } from "react-redux";
import { selectUser } from "app/store/userSlice";

const Root = styled("div")(({ theme }) => ({
  "& .username, & .email": {
    transition: theme.transitions.create("opacity", {
      duration: theme.transitions.duration.shortest,
      easing: theme.transitions.easing.easeInOut,
    }),
  },

  "& .avatar": {
    border:"2px solid black",
    transition: theme.transitions.create("all", {
      duration: theme.transitions.duration.shortest,
      easing: theme.transitions.easing.easeInOut,
    }),
    bottom: 0,
    "& > img": {
      borderRadius: "50%",
    },
  },
}));

function UserNavbarHeader(props) {
  const user = useSelector(selectUser);

  return (
    <Root className="user bg-white relative flex flex-col items-center justify-center p-16 pb-[3rem] shadow-0">
      <div className="flex flex-0 items-center justify-center ">
       <img
        className="logo-icon h-120"
        src="assets/images/logo/Logo.svg"
        alt="logo"
      />
      </div>
   
      {/* <div className="flex items-center justify-center mb-24">
        <Avatar
          sx={{
            backgroundColor: "white",
            color: "black",
          }}
          className="avatar text-32 font-bold w-96 h-96 uppercase"
          src={user?.data?.photoURL}
          alt={user.data.displayName}
        >
          {user.data.displayName.charAt(0)}
        </Avatar>
      </div>
      <Typography className="username text-14 whitespace-nowrap font-medium capitalize"  color="text.secondary">
        {user.data.displayName}
      </Typography> */}
      {/* <Typography
        className="email text-13 whitespace-nowrap font-medium"
        color="text.secondary"
      >
        {user.data.email}
      </Typography> */}
    </Root>
  );
}

export default UserNavbarHeader;
