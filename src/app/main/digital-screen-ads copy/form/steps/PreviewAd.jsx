import {
  Box,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  Typography,
} from "@mui/material";
import { LocationOnOutlined } from "@mui/icons-material";
import { useWatch } from "react-hook-form";
import commonUtils from "src/utils/commonUtils";
import dayjs from "dayjs";
import { useSelector } from "react-redux";
import clsx from "clsx";

const PreviewAd = ({ control }) => {
  const values = useWatch({ control });
  const userConfig = useSelector(({ userConfig }) => userConfig?.data);

  const renderPreviewItem = (label, value) => (
    <Box className="mb-12">
      <Typography
        variant="caption"
        color="textSecondary"
        className="uppercase font-bold block"
      >
        {label}
      </Typography>
      <Typography variant="body1" className="font-medium text-gray-900">
        {value || "N/A"}
      </Typography>
    </Box>
  );

  return (
    <Box className="p-10">
      <Grid container spacing={3}>
        <Grid item xs={12} md={7}>
          <Card className="rounded-16 shadow-none border">
            <CardContent className="p-24">
              <Typography
                variant="h6"
                className="mb-16 font-bold flex items-center gap-10"
              >
                Advertisement Information
              </Typography>
              <Divider className="mb-20" />

              <Grid container spacing={2}>
                <Grid item xs={6}>
                  {renderPreviewItem("Ad Type", values.ad_type)}
                </Grid>
                <Grid item xs={6}>
                  {renderPreviewItem(
                    "Ad Duration",
                    commonUtils.convertKeyToTitle(values.screen_ads_duration),
                  )}
                </Grid>
                <Grid item xs={12}>
                  {renderPreviewItem("Campaign Name", values.campaign_name)}
                </Grid>
                <Grid item xs={12}>
                  {renderPreviewItem("Captions", values.captions)}
                </Grid>
                {values.ad_type === "Banner" && (
                  <Grid item xs={12}>
                    {renderPreviewItem(
                      "Banner Duration",
                      `${values.digital_ad_duration} Seconds`,
                    )}
                  </Grid>
                )}
              </Grid>
            </CardContent>
          </Card>

          <Card className="rounded-16 shadow-none border mt-20">
            <CardContent className="p-24">
              <Typography
                variant="h6"
                className="mb-16 font-bold text-gray-800"
              >
                Locations & Screens
              </Typography>
              <Divider className="mb-20" />

              <Box className="mb-16">
                <Typography
                  variant="caption"
                  color="textSecondary"
                  className="uppercase font-bold block mb-8"
                >
                  Target Locations
                </Typography>
                <Box className="flex flex-wrap gap-8">
                  {values.selected_locations?.length > 0 ? (
                    values.selected_locations.map((loc) => (
                      <Chip
                        key={loc.id}
                        label={loc.label}
                        size="small"
                        variant="outlined"
                        color="primary"
                        icon={<LocationOnOutlined fontSize="small" />}
                      />
                    ))
                  ) : (
                    <Typography
                      variant="body2"
                      color="textSecondary"
                      className="italic"
                    >
                      No locations selected
                    </Typography>
                  )}
                </Box>
              </Box>

              <Box>
                <Typography
                  variant="caption"
                  color="textSecondary"
                  className="uppercase font-bold block mb-8"
                >
                  Selected Screens
                </Typography>
                <Box className="flex flex-wrap gap-8">
                  {values.selected_screens?.length > 0 ? (
                    values.selected_screens.map((screen) => (
                      <Chip
                        key={screen.id}
                        label={screen.label}
                        size="small"
                        variant="outlined"
                        color="secondary"
                      />
                    ))
                  ) : (
                    <Typography
                      variant="body2"
                      color="textSecondary"
                      className="italic"
                    >
                      No screens selected
                    </Typography>
                  )}
                </Box>
              </Box>
            </CardContent>
          </Card>

          <Card className="rounded-16 shadow-none border mt-20">
            <CardContent className="p-24">
              <Typography
                variant="h6"
                className="mb-16 font-bold text-gray-800"
              >
                Pricing & Billing Overview
              </Typography>
              <Divider className="mb-20" />

              <Box className="space-y-12 flex flex-col gap-10">
                {values.selected_screens?.map((screen) => {
                  const isFree = Number(screen.free_ads_limit) > 0;
                  const subTotal = isFree
                    ? 0
                    : Number(screen.price_per_day) || 0;

                  return (
                    <Box
                      key={screen.id}
                      className="p-16 rounded-12 bg-gray-50 border"
                    >
                      <Box className="flex justify-between items-start mb-8">
                        <Typography className="font-bold text-sm text-primary uppercase">
                          {screen.label}
                        </Typography>
                        {isFree && (
                          <Chip
                            label="Free Screen"
                            size="small"
                            color="success"
                            className="h-20 text-[10px] uppercase font-bold"
                          />
                        )}
                      </Box>
                      <Box className="flex justify-between items-center text-sm mb-4">
                        <Typography color="textSecondary">
                          Repetition × Ads × Duration × Rate
                        </Typography>
                        <Typography className="font-medium font-mono">
                          {screen.repetition} × {screen.max_number_of_ads} ×{" "}
                          {screen.max_ad_duration || 0}s × ₹
                          {Number(
                            userConfig?.digital_screen_price_per_second || 0,
                          ).toFixed(2)}
                        </Typography>
                      </Box>
                      <Box className="flex justify-between items-center text-sm mb-4">
                        <Typography color="textSecondary">
                          Per Day Price
                        </Typography>
                        <Typography
                          className={clsx(
                            "font-medium font-mono",
                            isFree && "line-through text-gray-400",
                          )}
                        >
                          ₹{Number(screen.price_per_day || 0).toFixed(2)}
                        </Typography>
                      </Box>

                      {isFree && (
                        <Box className="flex justify-between items-center text-sm mb-4">
                          <Typography color="textSecondary">
                            Free Ads Limit
                          </Typography>
                          <Typography className="font-bold text-green-600">
                            {screen.free_ads_limit} Ads
                          </Typography>
                        </Box>
                      )}

                      <Divider className="my-8" />
                      <Box className="flex justify-between items-center">
                        <Typography className="font-bold">
                          Screen Sub Total
                        </Typography>
                        <Typography
                          className={clsx(
                            "font-bold font-mono",
                            isFree ? "text-green-600" : "text-blue-600",
                          )}
                        >
                          {isFree ? "FREE" : `₹${subTotal.toLocaleString()}`}
                        </Typography>
                      </Box>
                    </Box>
                  );
                })}
              </Box>

              {values.selected_screens?.length > 0 && (
                <Box className="mt-24 p-20 rounded-16 bg-blue-50 border border-blue-100 flex justify-between items-center">
                  <Box>
                    <Typography className="font-bold text-blue-900 text-lg leading-tight text-uppercase">
                      Grand Total Amount
                    </Typography>
                  </Box>
                  <Typography className="text-2xl font-black text-blue-900 font-mono">
                    ₹
                    {(
                      values.selected_screens.reduce((acc, screen) => {
                        if (Number(screen?.free_ads_limit) > 0) return acc;

                        return acc + (Number(screen.price_per_day) || 0);
                      }, 0) || 0
                    ).toLocaleString()}
                  </Typography>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={5}>
          <Card className="rounded-16 shadow-none border sticky top-20">
            <CardContent className="p-24 text-center">
              <Typography variant="h6" className="mb-16 font-bold">
                Media Preview
              </Typography>
              <Divider className="mb-20" />

              <Box className="relative aspect-video rounded-12 overflow-hidden border bg-gray-50 flex items-center justify-center">
                {values.banners?.src ? (
                  values.ad_type === "Video" ? (
                    <video
                      src={
                        typeof values.banners?.src === "string"
                          ? values.banners?.src
                          : URL.createObjectURL(values.banners?.src)
                      }
                      controls
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <img
                      src={
                        typeof values.banners?.src === "string"
                          ? values.banners?.src
                          : URL.createObjectURL(values.banners?.src)
                      }
                      alt="Ad Preview"
                      className="w-full h-full object-contain"
                    />
                  )
                ) : (
                  <Typography variant="body2" color="textSecondary">
                    No media uploaded
                  </Typography>
                )}
              </Box>

              <Typography
                variant="body2"
                className="mt-16 text-gray-500 italic"
              >
                This is how your advertisement will appear on the digital
                screens.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default PreviewAd;
