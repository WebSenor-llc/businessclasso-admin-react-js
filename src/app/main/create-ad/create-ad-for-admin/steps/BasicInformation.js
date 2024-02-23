import FuseSvgIcon from "@fuse/core/FuseSvgIcon";
import {
  Autocomplete,
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
  lighten
} from "@mui/material";
import { showMessage } from "app/store/fuse/messageSlice";
import store from "app/store/index";
import "cropperjs/dist/cropper.css";
import React, { useEffect, useRef, useState } from "react";
import { Cropper } from "react-cropper";
import { Controller } from "react-hook-form";
import VideoThumbnail from "react-video-thumbnail";
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal";
import apiService from "src/app/services/apiService/apiService";
import CropperModal from "./CropperModal";

const ad_for_options = [
  { id: "Customer", label: "Customer" },
  { id: "Vendor", label: "Partner" },
  { id: "Both", label: "Both" },
];

function BasicInformation({
  control,
  errors,
  setValue,
  watch,
  banners,
  setBanners,
  getValues,
  setCroppedImg,
  croppedImg,
  getAudience,
}) {
  const [adTypeOptions, setAdTypeOptions] = useState([]);
  const [filterLoading, setFilterLoading] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [modalData, setModalData] = useState({ data: "", type: "" });
  const [singleBanner, setSingleBanner] = useState([]);
  const [bannerStyles, setBannerStyles] = useState();
  const [selectedAspectRatio, setSelectedAspectRatio] = useState({ width: "", height: "" });
  const [showCropperModal, setShowCropperModal] = useState(false)
  const [showDeleteAlert, setShowDeleteAlert] = useState(false)
  const [bannerLoaded, setBannerLoaded] = useState(false)

  const getAdvertisementType = () => {
    apiService
      .getAdvertisementType()
      .then((res) => {
        if (res?.code == 200) {
          const temp = [];
          res?.data?.map((item) => {
            temp.push({
              id: item?.name,
              label: item?.name == "Banners" ? "Double Banners" : item?.name,
              minimum_amount: item?.minimum_amount,
            });
          });
          setAdTypeOptions(temp);
        }
      })
      .catch((error) => console.log(error));
  };

  const getAdRate = async (adType) => {
    await apiService
      .getCommissionRate(adType)
      .then((res) => {
        if (res?.data?.status == 200) {
          const view_ad_rate = res?.data?.data?.find(
            (item) => item?.action_type == "view"
          );
          if (adType == 'Video') {
            const duration = watch("video_duration")
            const commission = view_ad_rate?.amount * duration
            setValue("commission", commission?.toFixed(2) || 0);
            setValue("view_ad.rate", commission?.toFixed(2) || 0);
            setValue("view_ad_amount", view_ad_rate?.amount)
          } else {
            setValue("commission", view_ad_rate?.amount);
            setValue("view_ad.rate", view_ad_rate?.amount);
          }

          const share_ad_rate = res?.data?.data?.find(
            (item) => item?.action_type == "share"
          );
          setValue("share_ad.rate", share_ad_rate?.amount);
          setValue("share_ad.type", adType);
          setValue("view_ad.type", adType);
        }
      })
      .catch((error) => console.log(error));
  };

  useEffect(() => {
    getAdvertisementType();
    if (watch("ad_type")?.id) {
      getAdRate(watch("ad_type")?.id);
    }
  }, [watch("ad_type")]);

  const handleChangeAdType = (item) => {
    const is_exist = banners?.some(banner => banner?.primary_key)
    if (is_exist) {
      setShowDeleteAlert(true)
    } else {
      setValue("minimum_amount", item?.minimum_amount);
      setValue("ad_type", item);
      setValue("banners", []);
      setBanners([]);
      getAdRate(item?.id);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      const adType = watch("ad_type")?.id;
      const file = e.target.files[0];
      const sizeInBytes = file.size;
      const sizeInMb = sizeInBytes / (1024 * 1024);
      setValue("isUpload", true);

      if (adType == "Banner") {
        // let temp = { ...banners }
        // temp.url = file
        let temp = [{ url: file }];
        setBanners(temp);
        setValue("banners", temp);
        setBannerLoaded(false)
        setShowCropperModal(true)
      } else if (adType == "Banners") {
        let temp = [...banners];
        temp.push({ url: file });
        let tempData = [{ url: file }];
        setBanners(temp);
        setSingleBanner(tempData);
        setValue("banners", temp);
        setBannerLoaded(false)
        setShowCropperModal(true)
      } else {
        const videoElement = document.createElement("video");
        videoElement.src = URL.createObjectURL(file);
        videoElement.onloadedmetadata = () => {
          const videoDuration = Math.round(videoElement.duration);
          setValue("video_duration", videoDuration);
          getAdRate("Video")
          if (videoDuration < 6) {
            store.dispatch(
              showMessage({
                message: `Video should be greater than 6 seconds.`,
                variant: "error",
              })
            );
          } else {
            // let temp = { ...banners }
            // temp.url = file
            let temp = [{ url: file }];
            setBanners(temp);
            setValue("banners", temp);
            setBannerLoaded(false)
            let videoRes = {
              width: Math.ceil(videoElement.videoWidth),
              height: Math.ceil(videoElement.videoHeight),
            }

            setValue("ads_img_details", videoRes);
          }

          URL.revokeObjectURL(videoElement.src);
        };
      }
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === "-" || event.key === "e" || event.key === "E") {
      event.preventDefault();
    }
  };

  const handleRemoveMedia = (item, key) => {
    if (item?.primary_key) {
      setShowDeleteModal(true);
      setModalData({ data: item, type: "media" });
    } else {
      const updated = croppedImg?.filter((el, index) => index != key);
      setBanners(updated);
      setCroppedImg(updated);
      setSingleBanner([]);
      setBannerStyles(null);
      setValue("banners", updated);
    }
  };

  const handleDeleteFilters = () => {
    setFilterLoading(true);
    const _form = new FormData();
    _form.append("type", modalData?.type);
    _form.append("id", modalData?.data?.primary_key);

    apiService
      .deleteAdvertisementData(_form)
      .then((res) => {
        if (res?.code == 200) {
          const updated = watch("banners")?.filter((el) => el?.primary_key != modalData?.data?.primary_key)
          setBanners(updated);
          setValue("banners", updated);
          setCroppedImg(updated)
          setShowDeleteModal(false);
          store.dispatch(
            showMessage({ message: res?.message, variant: "success" })
          );
        }
      })
      .catch((error) => console.log(error))
      .finally(() => setFilterLoading(false));
  };

  function handleCustomerCommission(inputValue) {
    if (inputValue > Number(watch("commission"))) {
      setValue("customer_commission", Number(watch("commission"))?.toFixed(2));
    }
  }

  function handleLoadImage(event) {
    if (!bannerLoaded) {
      const { naturalWidth, naturalHeight } = event?.target
      const obj = {
        width: naturalWidth,
        height: naturalHeight
      }
      setValue("ads_img_details", obj)
      setBannerLoaded(true)
    }
  }

  return (
    <React.Fragment>
      <CommonActionModal
        open={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title={"Delete Confirmation"}
        content={"Are you sure you want to delete this?"}
        actions={
          <>
            <Button onClick={() => setShowDeleteModal(false)}>No</Button>
            <Button
              disabled={filterLoading ? true : false}
              onClick={handleDeleteFilters}
            >
              Yes
            </Button>
          </>
        }
      />

      <CommonActionModal
        open={showDeleteAlert}
        handleClose={() => setShowDeleteAlert(false)}
        content={
          <div>
            <Typography className="text-center text-lg font-medium">
              Please delete the previous banners to change the advertisement type.
            </Typography>
            <div className="mt-20 flex justify-center">
              <Button
                size="small"
                color="secondary"
                variant="contained"
                onClick={() => setShowDeleteAlert(false)}
              >
                OK
              </Button>
            </div>
          </div>
        }
      />

      <Card className="py-16">
        <CardContent>
          <div className="grid gap-10 lg:grid-cols-2">
            <Controller
              name="ad_for"
              defaultValue=""
              control={control}
              render={({ field: { onChange, value } }) => (
                <Autocomplete
                  className="mx-4 mt-8 mb-16"
                  onChange={(event, item) => {
                    onChange(item);
                    setValue("ad_for", item);
                    if (item?.id != 'Customer') {
                      setValue("showBusinessFilters", true)
                    }
                  }}
                  value={value}
                  options={ad_for_options}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Ad For"
                      error={errors?.ad_for || ""}
                      helperText={errors?.ad_for?.id?.message || ""}
                    />
                  )}
                />
              )}
            />

            <div className="mx-4 mt-8 mb-16">
              <Controller
                name="ad_type"
                defaultValue=""
                control={control}
                render={({ field: { onChange, value } }) => (
                  <Autocomplete
                    onChange={(event, item) => {
                      // onChange(item);
                      handleChangeAdType(item);
                      getAudience();
                    }}
                    value={value}
                    options={adTypeOptions}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Ad Type*"
                        error={errors?.ad_type || ""}
                        helperText={errors?.ad_type?.id?.message || ""}
                      />
                    )}
                  />
                )}
              />
            </div>
          </div>

          {watch("ad_type")?.id == "Video" && (
            <div className="text-gray-800 mx-4">
              <Typography className="font-medium">
                Video(size/type): 250mb/.mp4
              </Typography>
              <Typography className="font-medium mt-2">
                Video Duration: {watch("video_duration")} seconds
              </Typography>
              <Typography className="font-medium">
                Rate: ₹
                {watch("commission")
                  ? parseFloat(watch("video_duration") * watch("commission")).toFixed(2)
                  : 0}{" "}
                per view @ ₹{watch("commission") ? watch("commission") : 0} per
                second.
              </Typography>
            </div>
          )}

          <div className="grid gap-10 lg:grid-cols-2 mt-5">
            <Controller
              name="commission"
              defaultValue=""
              control={control}
              render={({ field: { onChange, value } }) => (
                <TextField
                  className="mx-4 mt-8 mb-16"
                  label="Ad Rate (Cost per view)"
                  type="number"
                  variant="outlined"
                  InputProps={{
                    //  inputProps: {
                    //    min: 0,
                    //    inputMode: "numeric",
                    //  },
                    onKeyPress: handleKeyPress,
                  }}
                  onChange={(e) => {
                    onChange(e.target.value);
                    setValue("customer_commission", '');
                    const total_budget =
                      e.target.value * watch("viewers");
                    setValue("total_budget", total_budget);
                    setValue("commission", e.target.value);
                  }}
                  value={value}
                  error={errors?.commission || ""}
                  helperText={errors?.commission?.message || ""}
                />
              )}
            />

            <Controller
              name="customer_commission"
              defaultValue=""
              control={control}
              render={({ field: { onChange, value } }) => (
                <TextField
                  className="mx-4 mt-8 mb-16"
                  label="Customer Commission"
                  type="number"
                  InputProps={{
                    // inputProps: {
                    //   min: 0,
                    // inputMode: "numeric",
                    // },
                    onKeyPress: handleKeyPress,
                  }}
                  variant="outlined"
                  onChange={(e) => {
                    onChange(e.target.value);
                    handleCustomerCommission(e.target.value);
                  }}
                  value={value}
                  error={errors?.customer_commission || ""}
                  helperText={errors?.customer_commission?.message || ""}
                />
              )}
            />

            <Controller
              name="campaign_name"
              defaultValue=""
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  className="mx-4 mt-8 mb-16"
                  label="Campaign Name*"
                  type="text"
                  variant="outlined"
                  error={errors?.campaign_name || ""}
                  helperText={errors?.campaign_name?.message || ""}
                />
              )}
            />

            <Controller
              name="campaign_description"
              defaultValue=""
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  className="mx-4 mt-8 mb-16"
                  label="Campaign Description"
                  type="text"
                  variant="outlined"
                  error={errors?.campaign_description || ""}
                  helperText={errors?.campaign_description?.message || ""}
                />
              )}
            />

            <Controller
              name="captions"
              defaultValue=""
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  className="mx-4 mt-8 mb-16"
                  label="Ad Caption"
                  type="text"
                  variant="outlined"
                  error={errors?.captions || ""}
                  helperText={errors?.captions?.message || ""}
                />
              )}
            />
          </div>

          {/* {watch("ad_type")?.id == "Banners" && (
        <div className="mt-5">
          <FormControl>
            <FormLabel id="demo-row-radio-buttons-group-label">
              Select your banner dimension
            </FormLabel>
            <RadioGroup
              row
              aria-labelledby="demo-row-radio-buttons-group-label"
              name="row-radio-buttons-group"
              onChange={(e) => setValue("ads_size", e.target.value)}
              value={watch("ads_size")}
            >
              <FormControlLabel
                value="Horizontal"
                control={<Radio />}
                label="Horizontal"
              />
              <FormControlLabel
                value="Vertical"
                control={<Radio />}
                label="Vertical"
              />
            </RadioGroup>
          </FormControl>
        </div>
      )} */}
          {watch("ad_type")?.id === "Video" ? <Typography variant="caption" className="text-gray-600 py-6 mb-16 ps-4">Banner Video</Typography> : <Typography variant="caption" className="text-gray-600 py-6 mb-16 ps-4">Banner Image</Typography>}
          {/* {watch('ad_type')?.id === "Banners" && (
            <div className="flex gap-5">
              {aspectRatios.map((el) => {
                return <div className={`border rounded-md p-10 px-16 ${selectedAspectRatio.width === el.width && selectedAspectRatio.height === el.height ? "bg-primary" : "bg-gray-300"}  border-black cursor-pointer`} onClick={() => { setSelectedAspectRatio({ width: el.width, height: el.height }); }}>{el.name}</div>
              })}
            </div>
          )} */}
          {watch("ad_type")?.id &&
            (watch("ad_type")?.id == "Banners"
              ? (banners?.length < 2)
              : banners?.length == 0) && (
              <Box
                sx={{
                  backgroundColor: (theme) =>
                    theme.palette.mode === "light"
                      ? lighten(theme.palette.background.default, 0.4)
                      : lighten(theme.palette.background.default, 0.02),
                }}
                component="label"
                htmlFor="button-file"
                className="mt-5 productImageUpload flex items-center justify-center relative 
             min-w-128 w-128 h-128 rounded-16 mx-12 mb-24 overflow-hidden cursor-pointer 
             shadow hover:shadow-lg"
              >
                <input
                  accept={
                    watch("ad_type")?.id !== "Video"
                      ? "image/*"
                      : "video/mp4,video/x-m4v,video/*"
                  }
                  className="hidden"
                  id="button-file"
                  type="file"
                  onChange={handleFileChange}
                />
                <FuseSvgIcon size={32} color="action">
                  heroicons-outline:upload
                </FuseSvgIcon>
              </Box>
            )}

          <div>
            {banners?.length > 0 &&
              (watch("ad_type")?.id == "Video" ? (
                <div className="w-[400px] h-auto">
                  {croppedImg?.[0]?.primary_key ?
                    <React.Fragment>
                      <video
                        src={banners?.[0]?.url}
                        controls
                        className="h-auto max-h-[300px] rounded-md"
                      />
                      <Button
                        variant="contained"
                        className="mr-4 mt-8"
                        color="secondary"
                        onClick={() => handleRemoveMedia(croppedImg?.[0])}
                      >
                        Remove
                      </Button>
                    </React.Fragment>
                    :
                    <>
                      <Card className="my-16">
                        <CardContent>
                          <VideoThumbnail
                            className="mt-10 rounded-md"
                            videoUrl={URL.createObjectURL(banners?.[0]?.url)}
                            thumbnailHandler={(thumbnail) => {
                              fetch(thumbnail)
                                .then((res) => res.blob())
                                .then((blob) => {
                                  const file = new File([blob], "File name", {
                                    type: "image/png",
                                  });
                                  const data = { ...watch('ads_img_details') }
                                  data.thumbnail = file;
                                  setValue("ad_video_thumbnail", file);
                                });
                            }}
                            renderThumbnail={false}
                            snapshotAtTime={6}
                          />

                          <video
                            src={banners?.[0]?.primary_key ? banners?.[0]?.url : URL.createObjectURL(banners?.[0]?.url)}
                            controls
                            className="h-auto max-h-[300px] rounded-md"
                          />

                          <Button
                            variant="contained"
                            className="mr-4 mt-8 primary-color"

                            onClick={() => handleRemoveMedia(URL.createObjectURL(banners[0]?.url), 0)}
                          >
                            Remove
                          </Button>
                        </CardContent>
                      </Card>

                    </>}
                </div>
              ) : watch("ad_type")?.id == "Banner" ? (
                <>
                  {croppedImg?.length > 0 ? (
                    <div className="flex gap-16">
                      {croppedImg?.map((item, index) => {
                        return (
                          <Card className="p-4">
                            <CardContent>
                              <img
                                key={index}
                                src={item?.primary_key ? item?.url : URL.createObjectURL(item?.url)}
                                className="h-[20rem]   w-[20rem] border mt-6 object-contain rounded-md ml-4"
                                onLoad={handleLoadImage}
                              />
                              <Button
                                variant="contained"
                                className="mr-4 mt-8 primary-color"
                                onClick={() => handleRemoveMedia(item, index)}
                              >
                                Remove
                              </Button>
                            </CardContent>
                          </Card>

                        );
                      })}
                    </div>
                  ) : (
                    <CropperModal
                      show={showCropperModal}
                      setShow={setShowCropperModal}
                      banners={banners}
                      setBanners={setBanners}
                      croppedImg={croppedImg}
                      setCroppedImg={setCroppedImg}
                      setValue={setValue}
                      bannerStyles={bannerStyles}
                      setBannerStyles={setBannerStyles}
                      selectedAspectRatio={selectedAspectRatio}
                      setSelectedAspectRatio={setSelectedAspectRatio}
                      setSingleBanner={setSingleBanner}
                      singleBanner={singleBanner}
                      watch={watch}
                      handleRemoveMedia={handleRemoveMedia}
                    />
                    //   <>
                    //     <Cropper
                    //       ref={cropperRef}
                    //       src={
                    //         banners?.[0]?.primary_key
                    //           ? banners?.[0]?.url
                    //           : URL.createObjectURL(banners?.[0]?.url)
                    //       }
                    //       style={{ height: 400, width: "100%" }}
                    //       //aspectRatio={selectedAspectRatio}
                    //       initialAspectRatio={selectedAspectRatio}
                    //       guides={true}
                    //       scale={1}
                    //       viewMode={2}
                    //       crop={crop}
                    //     />
                    //     {/* <div className="mt-4">
                    //   <Typography>Select Aspect Ratio:</Typography>
                    //   <div className="flex gap-3 my-4">
                    //     {aspectRatios?.map((ratio, index) => (
                    //       <Typography
                    //         className={clsx(
                    //           "mx-3 cursor-pointer border-2 border-[#595959!important] px-6 rounded-md ",
                    //           selectedAspectRatio == ratio?.width / ratio?.height
                    //             ? "bg-[#595959] text-white"
                    //             : ""
                    //         )}
                    //         key={index}
                    //         onClick={() => selectAspectRatio(ratio)}
                    //       >
                    //         {ratio?.name}
                    //       </Typography>
                    //     ))}
                    //   </div>
                    // </div> */}
                    //     <Button
                    //       variant="contained"
                    //       className="mr-4 mt-8 primary-color"
                    //       onClick={() => onCrop("single")}
                    //     >
                    //       Crop
                    //     </Button>
                    //     <Button
                    //         variant="contained"
                    //         className="mr-4 mt-8 primary-color"

                    //         onClick={() => handleRemoveMedia(singleBanner?.[0], 0)}
                    //       >
                    //         Remove
                    //       </Button>
                    //   </>
                  )}
                </>
              ) : (
                <>
                  {croppedImg?.length > 0 &&
                    <div className="flex gap-16">
                      {croppedImg?.map((item, index) => {
                        return (
                          <Card className="p-4">
                            <CardContent>
                              <img
                                key={index}
                                src={item?.primary_key ? item?.url : URL.createObjectURL(item?.url)}
                                className="h-auto w-auto rounded-md ml-4 my-4"
                                onLoad={handleLoadImage}
                              />
                              <Button
                                variant="contained"
                                className="mr-4 mt-8 primary-color"
                                onClick={() => handleRemoveMedia(item, index)}
                              >
                                Remove
                              </Button>
                            </CardContent>
                          </Card>
                        );
                      })}
                    </div>
                  }
                  {singleBanner?.length > 0 && (
                    <CropperModal
                      show={showCropperModal}
                      setShow={setShowCropperModal}
                      banners={banners}
                      setBanners={setBanners}
                      croppedImg={croppedImg}
                      setCroppedImg={setCroppedImg}
                      setValue={setValue}
                      bannerStyles={bannerStyles}
                      setBannerStyles={setBannerStyles}
                      selectedAspectRatio={selectedAspectRatio}
                      setSelectedAspectRatio={setSelectedAspectRatio}
                      setSingleBanner={setSingleBanner}
                      singleBanner={singleBanner}
                      watch={watch}
                      handleRemoveMedia={handleRemoveMedia}
                    />
                    //   <>
                    //     <Cropper
                    //       ref={cropperRef1}
                    //       src={
                    //         singleBanner?.[0]?.url &&
                    //         URL.createObjectURL(singleBanner?.[0]?.url)
                    //       }
                    //       style={{ height: 450, width: "100%" }}
                    //       /*   aspectRatio={"2:2"}
                    //         initialAspectRatio={'2:2'} */
                    //       guides={true}
                    //       cropBoxResizable={false}
                    //       aspectRatio={selectedAspectRatio.width / selectedAspectRatio.height} // Adjust the ratio as needed
                    //       autoCropArea={1}
                    //       dragMode="move"
                    //       scalable={true}
                    //       cropBoxMovable={true}
                    //       crop={crop}
                    //     />
                    //     {/* <div className="mt-4">
                    //   <Typography>Select Aspect Ratio:</Typography>
                    //   <div className="flex gap-3 my-4">
                    //     {aspectRatios?.map((ratio, index) => (
                    //       <Typography
                    //         className={clsx(
                    //           "mx-3 cursor-pointer border-2 border-[#595959!important] px-6 rounded-md ",
                    //           selectedAspectRatio == ratio?.width / ratio?.height
                    //             ? "bg-[#595959] text-white"
                    //             : ""
                    //         )}
                    //         key={index}
                    //         onClick={() => selectAspectRatio(ratio)}
                    //       >
                    //         {ratio?.name}
                    //       </Typography>
                    //     ))}
                    //   </div>
                    // </div> */}
                    //     <Button
                    //       variant="contained"
                    //       className="mr-4 mt-8 primary-color"
                    //       onClick={() => onCrop("multi")}
                    //     >
                    //       Crop
                    //     </Button>
                    //     <Button
                    //       variant="contained"
                    //       className="mr-4 mt-8 primary-color"

                    //       onClick={() => handleRemoveMedia(singleBanner?.[0], 0)}
                    //     >
                    //       Remove
                    //     </Button>
                    //   </>
                  )}
                </>
              ))}
          </div>

          {errors?.banners && (
            <Typography className="mt-2 text-sm text-red-600">
              {errors?.banners?.message}
            </Typography>
          )}
        </CardContent>
      </Card>
    </React.Fragment>
  );
}

export default BasicInformation;
