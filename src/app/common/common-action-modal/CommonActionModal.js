import { Dialog, IconButton, DialogActions, DialogContent, AppBar, Toolbar, Typography, Slide } from "@mui/material";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import React from "react";
import CloseIcon from '@mui/icons-material/Close';

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

function CommonActionModal(props) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <Dialog
      fullScreen={fullScreen}
      open={props.open}
      onClose={props.handleClose}
      TransitionComponent={Transition}
      aria-labelledby="responsive-dialog-title"
      PaperProps={{
        style: {
          minWidth: props?.minWidth ? props?.minWidth : "40%",
          height: props?.height ? props?.height : 'auto'
        },
      }}
    >
      {props?.title && (
        <AppBar position="static" className="bg-primary-color" elevation={1}>
          <Toolbar className="flex justify-between w-full">
            <Typography variant="subtitle1" color="inherit">
              {props?.title}
            </Typography>
            {props?.showCloseIcon && (
              <IconButton onClick={props?.handleClose}>
                <CloseIcon className="text-white" />
              </IconButton>
            )}
          </Toolbar>
        </AppBar>
      )}
      {/* <DialogTitle id="responsive-dialog-title">{props.title}</DialogTitle> */}
      <DialogContent>{props.content}</DialogContent>
      <DialogActions>{props.actions}</DialogActions>
    </Dialog>
  );
}

export default CommonActionModal;
