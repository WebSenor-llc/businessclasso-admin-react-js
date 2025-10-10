import { showMessage } from "app/store/fuse/messageSlice";
import store from "app/store/index";
import React, { useState } from "react";
import apiService from "src/app/services/apiService/apiService";
import {
  Box,
  Typography,
  FormHelperText,
  Button,
  lighten,
} from "@mui/material";
import FuseInformation from "src/app/common/information/FuseInformation";
import FuseSvgIcon from "@fuse/core/FuseSvgIcon";
import CropperModal from "./CropperModal";

function ProductImages({
  t,
  productImages,
  errors,
  setProductImages,
  setValue,
}) {
  const [cropperImg, setCropperImg] = useState(null);
  const [isImageDeleting, setIsImageDeleting] = useState(false);
  const [showCropperModal, setShowCropperModal] = useState(false);
  const { userConfig } = store.getState();
  const PRODUCT_IMAGE_LIMIT = userConfig?.data?.PRODUCT_IMAGE_LIMIT || 5;

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      const file = e.target.files[0];
      if (productImages.length < PRODUCT_IMAGE_LIMIT) {
        setCropperImg({ url: file, primary_key: "" });
        setShowCropperModal(true);
      } else {
        store.dispatch(
          showMessage({ message: `${t("PRODUCTIMAGELIMIT")} ${PRODUCT_IMAGE_LIMIT}`, variant: "error" })
        );
      }
    }
  };

  const handleRemoveImage = (item, index) => {
    if (!item?.primary_key) {
      const updated = productImages.filter(
        (element, key) => index != key && element
      );
      setProductImages(updated);
      setValue("productImages", updated);
    } else {
      setIsImageDeleting(true);
      apiService
        .deleteProductImage(item?.primary_key)
        .then((res) => {
          if (res?.code == 200) {
            const updated = productImages.filter(
              (element, key) => index != key && element
            );
            setProductImages(updated);
            setValue("productImages", updated);
            store.dispatch(
              showMessage({ message: res?.message, variant: "success" })
            );
          }
        })
        .catch((error) => console.log(error))
        .finally(() => setIsImageDeleting(false));
    }
  };

  return (
    <React.Fragment>
      {showCropperModal && (
        <CropperModal
          t={t}
          productImages={productImages}
          setProductImages={setProductImages}
          setValue={setValue}
          setShow={setShowCropperModal}
          show={showCropperModal}
          cropperImg={cropperImg}
        />
      )}

      {productImages?.length == 0 && (
        <Box
          sx={{
            backgroundColor: (theme) =>
              theme.palette.mode === "light"
                ? lighten(theme.palette.background.default, 0.4)
                : lighten(theme.palette.background.default, 0.02),
          }}
          component="label"
          htmlFor="button-file"
          className="flex-col productImageUpload flex items-center justify-center relative min-w-[170px] w-[170px] h-[150px] rounded-16 mx-12 overflow-hidden cursor-pointer shadow hover:shadow-lg"
        >
          <input
            accept={"image/*"}
            className="hidden"
            id="button-file"
            type="file"
            onChange={handleFileChange}
          />

          <FuseSvgIcon size={32} color="action">
            heroicons-outline:upload
          </FuseSvgIcon>

          <div className="mt-5"> {t("chooseimage")} </div>
        </Box>
      )}

      <div className="flex items-center gap-10 flex-wrap">
        {productImages?.map((item, index) => (
          <div key={index}>
            <img
              src={
                item?.primary_key ? item?.url : URL.createObjectURL(item?.url)
              }
              className="h-[270px] w-[300px] min-w-[300px] object-contain rounded-md ml-4"
            />

            <Button
              color="secondary"
              disabled={isImageDeleting}
              onClick={() => handleRemoveImage(item, index)}
            >
              {t("REMOVE")}
            </Button>
          </div>
        ))}

        {productImages?.length > 0 &&
          productImages?.length < PRODUCT_IMAGE_LIMIT && (
            <Box
              sx={{
                backgroundColor: (theme) =>
                  theme.palette.mode === "light"
                    ? lighten(theme.palette.background.default, 0.4)
                    : lighten(theme.palette.background.default, 0.02),
              }}
              component="label"
              htmlFor="button-file"
              className="productImageUpload flex items-center justify-center relative rounded-16 overflow-hidden cursor-pointer shadow hover:shadow-lg"
            >
              <input
                accept="image/*"
                className="hidden"
                id="button-file"
                type="file"
                onChange={handleFileChange}
              />

              <Typography className="p-10 font-medium">+ {t("ADD")}</Typography>
            </Box>
          )}
      </div>
      {productImages?.length == 0 && errors?.productImages && (
        <FormHelperText className="text-red-600">
          {errors?.productImages?.message}
        </FormHelperText>
      )}

      <div className="mt-10">
        <FuseInformation
          content={`${t("PRODUCTIMAGELIMIT")} ${PRODUCT_IMAGE_LIMIT} ${t(
            "imagesofproduct"
          )}`}
        />
      </div>
    </React.Fragment>
  );
}

export default ProductImages;
