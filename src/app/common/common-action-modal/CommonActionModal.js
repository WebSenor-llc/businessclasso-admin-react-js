import {Dialog,DialogActions,DialogContent,DialogTitle,AppBar,Toolbar,Typography} from "@mui/material";
  import useMediaQuery from "@mui/material/useMediaQuery";
  import { useTheme } from "@mui/material/styles";
  
  function CommonActionModal(props) {
    const theme = useTheme();
    const fullScreen = useMediaQuery(theme.breakpoints.down("md"));
  
    return (
      <Dialog
        fullScreen={fullScreen}
        open={props.open}
        onClose={props.handleClose}
        aria-labelledby="responsive-dialog-title"
        PaperProps={{
          style: {
            minWidth: "40%",
          },
        }}
      >
        <AppBar position="static" className="bg-primary-color" elevation={1}>
          <Toolbar className="flex w-full">
            <Typography variant="subtitle1" color="inherit">
            {props.title}
            </Typography>
          </Toolbar>
        </AppBar>
        {/* <DialogTitle id="responsive-dialog-title">{props.title}</DialogTitle> */}
        <DialogContent>{props.content}</DialogContent>
        <DialogActions>{props.actions}</DialogActions>
      </Dialog>
    );
  }
  
  export default CommonActionModal;
  