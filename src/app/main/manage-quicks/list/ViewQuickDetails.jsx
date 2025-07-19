import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";
import { useTranslation } from "react-i18next";

const ViewQuickDetails = ({ show, onClose, data }) => {
  const { t } = useTranslation("quicks");

  return (
    <Dialog open={show} onClose={onClose}>
      <DialogTitle>{t("quickDetails")}</DialogTitle>
      <DialogContent>
        <div className="flex flex-col gap-5">
          {data?.type === "image" && (
            <img
              src={data?.media_url}
              alt="quick"
              className="h-[500px] object-fill"
            />
          )}

          {data?.type === "video" && (
            <video
              autoPlay
              controls
              src={data?.media_url}
              className="h-[500px] object-fill"
            />
          )}

          <Typography variant="body1">{data?.description}</Typography>
        </div>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>{t("close")}</Button>
      </DialogActions>
    </Dialog>
  );
};

export default ViewQuickDetails;
