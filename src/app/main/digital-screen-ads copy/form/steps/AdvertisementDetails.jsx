import {
  Box,
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
  lighten,
} from "@mui/material";
import { Controller, useWatch } from "react-hook-form";
import commonUtils from "src/utils/commonUtils";
import FuseSvgIcon from "@fuse/core/FuseSvgIcon";
import { useSelector } from "react-redux";
import apiService from "src/app/services/apiService/apiService";

const AdvertisementDetails = ({ control, errors, setValue }) => {
  const { banners, ad_type } = useWatch({ control });
  const userConfig = useSelector(({ userConfig }) => userConfig?.data);

  const handleBannerSelect = (ev) => {
    const minVideoDuration = userConfig?.DIGITAL_VIDEO_MIN_DURATION || 0;
    const maxVideoDuration = userConfig?.DIGITAL_VIDEO_MAX_DURATION || 0;

    const file = ev.target?.files?.[0];

    if (file) {
      if (ad_type === "Video") {
        const videoElement = document.createElement("video");
        videoElement.src = URL.createObjectURL(file);

        videoElement.onloadedmetadata = () => {
          const videoDuration = Math.round(videoElement.duration);
          if (
            videoDuration > maxVideoDuration ||
            videoDuration < minVideoDuration
          ) {
            alert(
              `Video should not be greater than ${maxVideoDuration} seconds or less than ${minVideoDuration} seconds for Digital Screen.`,
            );

            return;
          }

          setValue("banners", {
            src: file,
          });
        };
      } else {
        setValue("banners", {
          src: file,
        });
      }
    }
  };

  const handleDeleteBanner = async () => {
    setValue("banners", null);

    if (banners?.id) {
      const payload = new FormData();
      payload.append("type", "media");
      payload.append("id", banners?.id);
      await apiService.deleteAdvertisementData(payload);
    }
  };

  return (
    <div className="grid gap-20">
      <div className="grid gap-20 sm:grid-cols-2">
        <FormControl fullWidth error={!!errors?.ad_type}>
          <InputLabel id="ad-type-label">Ad Type</InputLabel>
          <Controller
            name="ad_type"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                label="Ad Type"
                labelId="ad-type-label"
                onChange={(e) => {
                  field.onChange(e);
                  setValue("banners", null);
                }}
              >
                {["Banner", "Video"].map((type) => (
                  <MenuItem key={type} value={type}>
                    {type}
                  </MenuItem>
                ))}
              </Select>
            )}
          />
          <FormHelperText>{errors?.ad_type?.message}</FormHelperText>
        </FormControl>

        <FormControl fullWidth error={!!errors?.screen_ads_duration}>
          <InputLabel id="ad-duration-label">Ad Duration</InputLabel>
          <Controller
            name="screen_ads_duration"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                labelId="ad-duration-label"
                label="Ad Duration"
              >
                {screenDurationOptions.map((duration) => (
                  <MenuItem key={duration} value={duration}>
                    {commonUtils.convertKeyToTitle(duration)}
                  </MenuItem>
                ))}
              </Select>
            )}
          />
          <FormHelperText>
            {errors?.screen_ads_duration?.message}
          </FormHelperText>
        </FormControl>

        <Controller
          name="campaign_name"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Campaign Name"
              placeholder="Enter Campaign Name"
              error={!!errors?.campaign_name}
              helperText={errors?.campaign_name?.message}
            />
          )}
        />
      </div>

      <div className="grid gap-20 sm:grid-cols-2">
        <Controller
          name="captions"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              multiline
              minRows={8}
              label="Ad Caption"
              placeholder="Enter Ad Caption"
              error={!!errors?.captions}
              helperText={errors?.captions?.message}
            />
          )}
        />
      </div>

      <div>
        <Typography className="font-medium mb-10">
          {banners?.src ? "Change" : "Upload"}{" "}
          {ad_type === "Video" ? "Video" : "Banner"}
        </Typography>
        {banners?.src ? (
          <div className="relative w-128 h-128 rounded-16 overflow-hidden border group">
            {ad_type === "Video" ? (
              <video
                src={
                  typeof banners?.src === "string"
                    ? banners?.src
                    : URL.createObjectURL(banners?.src)
                }
                className="w-full h-full object-cover"
              />
            ) : (
              <img
                src={
                  typeof banners?.src === "string"
                    ? banners?.src
                    : URL.createObjectURL(banners?.src)
                }
                alt="Banner Preview"
                className="w-full h-full object-cover"
              />
            )}
            <Box
              className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
              onClick={handleDeleteBanner}
            >
              <FuseSvgIcon size={32} className="text-white">
                heroicons-outline:trash
              </FuseSvgIcon>
            </Box>
          </div>
        ) : (
          <Box
            sx={{
              backgroundColor: (theme) =>
                theme.palette.mode === "light"
                  ? lighten(theme.palette.background.default, 0.4)
                  : lighten(theme.palette.background.default, 0.02),
            }}
            component="label"
            htmlFor="banner-upload"
            className="flex items-center justify-center w-128 h-128 rounded-16 border-2 border-dashed border-gray-300 cursor-pointer hover:bg-gray-50 transition-colors"
          >
            <input
              accept={ad_type === "Video" ? "video/*" : "image/*"}
              className="hidden"
              id="banner-upload"
              type="file"
              onChange={handleBannerSelect}
            />
            <div className="flex flex-col items-center">
              <FuseSvgIcon size={32} color="action">
                heroicons-outline:upload
              </FuseSvgIcon>
              <Typography className="text-12 text-secondary mt-8 uppercase font-bold">
                Upload {ad_type === "Video" ? "Video" : "Banner"}
              </Typography>
            </div>
          </Box>
        )}

        {errors?.banners && (
          <FormHelperText error>{errors?.banners?.message}</FormHelperText>
        )}
      </div>
    </div>
  );
};

export default AdvertisementDetails;

const screenDurationOptions = [
  "daily",
  "weekly",
  "15_days",
  "monthly",
  "quarterly",
  "half_yearly",
  "yearly",
];
