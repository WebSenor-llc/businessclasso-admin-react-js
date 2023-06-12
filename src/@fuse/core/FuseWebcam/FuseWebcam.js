import { AppBar, Toolbar, Typography } from "@mui/material";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import React from "react";
import Webcam from "react-webcam";

const FuseWebCam = (props) => {
  const webcamRef = React.useRef(null);
  const [openDeleteModal, setDeleteModal] = React.useState(false);
  const videoConstraints = {
    width: 1280,
    height: 720,
    facingMode: "user",
  };

  const handleModalClose = () => {
    setDeleteModal(false);
  };
  const handleModalSuccess = React.useCallback(() => {
    const imageSrc = webcamRef.current.getScreenshot();
    props.onCaptureImage(imageSrc);
    setDeleteModal(false);
  }, [webcamRef]);
  const capture = () => {
    setDeleteModal(true);
  };

  return (
    <>
      <Dialog
        open={openDeleteModal}
        onClose={handleModalClose}
        fullWidth
        maxWidth="sm"
      >
        <AppBar position="static" elevation={1}>
          <Toolbar className="flex w-full">
            <Typography variant="subtitle1" color="inherit">
              Profile
            </Typography>
          </Toolbar>
        </AppBar>

        <DialogContent classes={{ root: "p-20" }}>
          <Webcam
            audio={false}
            height={720}
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            width={1280}
            videoConstraints={videoConstraints}
          />
        </DialogContent>
        <DialogActions>
          <Button
            className="normal-case whitespace-no-wrap"
            variant="contained"
            onClick={handleModalClose}
            color="primary"
          >
            Close
          </Button>
          <Button
            onClick={handleModalSuccess}
            className="normal-case whitespace-no-wrap"
            variant="contained"
            color="secondary"
          >
            Capture
          </Button>
        </DialogActions>
      </Dialog>

      <Button
        className="normal-case whitespace-no-wrap"
        variant="contained"
        onClick={capture}
        color="primary"
      >
        Capture photo
      </Button>
    </>
  );
};

export default FuseWebCam;
