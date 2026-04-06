import {
  Card,
  CardContent,
  Divider,
  Grid,
  IconButton,
  Typography,
} from "@mui/material";
import Box from "@mui/material/Box";
import FuseSvgIcon from "@fuse/core/FuseSvgIcon";
import clsx from "clsx";

const DigitalScreenCard = ({ screen, handleRemove }) => {
  const detailItem = (label, value, key) => {
    return (
      <Box className="flex items-center justify-between py-4">
        <Typography
          variant="body2"
          color="textSecondary"
          className="font-medium"
        >
          {label}
        </Typography>
        <Typography
          variant="body2"
          className={clsx(
            "font-bold",
            key === "free_ads_limit" ? "text-green-500" : "text-gray-800",
          )}
        >
          {value}
        </Typography>
      </Box>
    );
  };

  return (
    <Card className="rounded-16 shadow-none border overflow-hidden transition-all hover:shadow-md">
      <CardContent className="p-20">
        <Box className="flex items-start justify-between mb-16">
          <Box>
            <Typography variant="h6" className="font-bold text-primary">
              {screen.label}
            </Typography>
            <Typography
              variant="caption"
              color="textSecondary"
              className="uppercase font-bold"
            >
              #{screen.id} | {screen.category || "No Category"}
            </Typography>
          </Box>
          <IconButton
            size="small"
            color="error"
            onClick={handleRemove}
            className="bg-red-50 hover:bg-red-100"
          >
            <FuseSvgIcon size={20}>heroicons-outline:trash</FuseSvgIcon>
          </IconButton>
        </Box>

        <Divider className="mb-16" />

        <Grid container spacing={16}>
          <Grid item xs={12}>
            {detailItem("Repetition", `${screen.repetition} Times/Cycle`)}
            {detailItem("Price Per Day", `₹${screen.price_per_day}`)}
            {detailItem("Max Ad Duration", `${screen.max_ad_duration} Sec`)}
            {detailItem("Max Number of Ads", `${screen.max_number_of_ads} Ads`)}
            {screen.free_ads_limit
              ? detailItem(
                  "Free Ads Limit",
                  `${screen.free_ads_limit} Ads`,
                  "free_ads_limit",
                )
              : null}
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default DigitalScreenCard;
