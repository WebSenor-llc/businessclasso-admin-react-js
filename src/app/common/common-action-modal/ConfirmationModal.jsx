import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import { useTranslation } from "react-i18next";

const ConfirmationModal = ({
  show,
  setShow,
  title,
  message,
  disable,
  onSubmit,
}) => {
  const { t } = useTranslation("common");

  const handleClose = () => setShow(false);

  return (
    <Dialog
      open={show}
      onClose={handleClose}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
      sx={{
        ".MuiPaper-root": {
          minWidth: "40%",
        },
      }}
    >
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        <div className="p-5">
          <Alert severity="info">{message}</Alert>
        </div>
      </DialogContent>
      <DialogActions>
        <Button size="small" onClick={handleClose}>
          {t("CANCEL")}
        </Button>
        <Button
          size="small"
          color="secondary"
          variant="contained"
          disabled={Boolean(disable)}
          onClick={onSubmit}
        >
          {disable ? t("PLEASEWAIT") : t("OK")}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ConfirmationModal;
