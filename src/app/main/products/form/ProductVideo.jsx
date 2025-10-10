import FuseSvgIcon from "@fuse/core/FuseSvgIcon";
import { Box, Button, lighten, Typography } from "@mui/material";
import { showMessage } from "app/store/fuse/messageSlice";
import store from "app/store/index";
import { memo, useState } from "react";
import FuseInformation from "src/app/common/information/FuseInformation";
import apiService from "src/app/services/apiService/apiService";

const ProductVideo = ({ t, setValue, productVideos, setProductVideos }) => {
  const [isVideoDeleting, setIsVideoDeleting] = useState(false);
  const { userConfig } = store.getState();
  const PRODUCT_VIDEO_LIMIT = userConfig?.data?.PRODUCT_VIDEO_LIMIT || 1;

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      const file = e.target.files[0];
      const tempVideos = [...productVideos, { url: file, primary_key: "" }];
      if (productVideos?.length < PRODUCT_VIDEO_LIMIT) {
        setProductVideos(tempVideos);
        setValue("productVideos", tempVideos);
      } else {
        store.dispatch(
          showMessage({
            message: `${t("PRODUCTVIDEOLIMIT")} ${PRODUCT_VIDEO_LIMIT}`,
            variant: "error",
          })
        );
      }
    }
  };

  const handleRemoveImage = async (item, index) => {
    if (!item?.primary_key) {
      const updated = productVideos?.filter(
        (element, key) => index != key && element
      );
      setProductVideos(updated);
    } else {
      setIsVideoDeleting(true);
      try {
        const response = await apiService.deleteProductImage(item?.primary_key);
        if (response?.code == 200) {
          const updated = productVideos.filter(
            (element, key) => index != key && element
          );
          setProductVideos(updated);
          setValue("productVideos", updated);
          store.dispatch(
            showMessage({ message: res?.message, variant: "success" })
          );
        }
      } catch (error) {
        console.log(error);
      } finally {
        setIsVideoDeleting(false);
      }
    }
  };

  return (
    <div className="mt-20">
      {productVideos?.length == 0 && (
        <Box
          sx={{
            backgroundColor: (theme) =>
              theme.palette.mode === "light"
                ? lighten(theme.palette.background.default, 0.4)
                : lighten(theme.palette.background.default, 0.02),
          }}
          component="label"
          htmlFor="button-file-2"
          className="flex-col productImageUpload flex items-center justify-center relative min-w-[170px] w-[170px] h-[150px] rounded-16 mx-12 overflow-hidden cursor-pointer shadow hover:shadow-lg"
        >
          <input
            accept="video/mp4"
            className="hidden"
            id="button-file-2"
            type="file"
            onChange={handleFileChange}
          />

          <FuseSvgIcon size={32} color="action">
            heroicons-outline:upload
          </FuseSvgIcon>

          <div className="mt-5"> {t("choosevideo")} </div>
        </Box>
      )}

      <div className="flex items-center gap-10 flex-wrap">
        {productVideos?.map((item, index) => {
          return (
            <div key={index}>
              <video
                controls
                src={
                  item?.primary_key ? item?.url : URL.createObjectURL(item?.url)
                }
                className="h-[270px] w-[300px] min-w-[300px] object-contain rounded-md ml-4"
              ></video>

              <Button
                color="secondary"
                disabled={isVideoDeleting}
                onClick={() => handleRemoveImage(item, index)}
              >
                {t("REMOVE")}
              </Button>
            </div>
          );
        })}

        {productVideos?.length > 0 &&
          productVideos?.length < PRODUCT_VIDEO_LIMIT && (
            <Box
              sx={{
                backgroundColor: (theme) =>
                  theme.palette.mode === "light"
                    ? lighten(theme.palette.background.default, 0.4)
                    : lighten(theme.palette.background.default, 0.02),
              }}
              component="label"
              htmlFor="button-file-2"
              className="productImageUpload flex items-center justify-center relative rounded-16 overflow-hidden cursor-pointer shadow hover:shadow-lg"
            >
              <input
                accept="video/*"
                className="hidden"
                id="button-file-2"
                type="file"
                onChange={handleFileChange}
              />

              <Typography className="p-10 font-medium">+ {t("ADD")}</Typography>
            </Box>
          )}
      </div>

      <div className="mt-10">
        <FuseInformation
          content={`${t("PRODUCTIMAGELIMIT")} ${PRODUCT_VIDEO_LIMIT} ${t(
            "videosofproduct"
          )}`}
        />
      </div>
    </div>
  );
};

// export default memo(ProductVideo);
export default ProductVideo;
