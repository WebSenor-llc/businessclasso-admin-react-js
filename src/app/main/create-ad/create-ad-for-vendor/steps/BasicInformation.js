import FuseSvgIcon from "@fuse/core/FuseSvgIcon";
import {
  Autocomplete,
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
  lighten,
} from "@mui/material";
import { showMessage } from "app/store/fuse/messageSlice";
import store from "app/store/index";
import "cropperjs/dist/cropper.css";
import React, { useEffect, useState } from "react";
import { Controller } from "react-hook-form";
import VideoThumbnail from "react-video-thumbnail";
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal";
import apiService from "src/app/services/apiService/apiService";
import CropperModal from "./CropperModal";

export const screenDurationOptions = [
  { id: "daily", label: "Daily" },
  { id: "weekly", label: "Weekly" },
  { id: "15_days", label: "15 Days" },
  { id: "monthly", label: "Monthly" },
  { id: "quarterly", label: "Quarterly" },
  { id: "half_yearly", label: "Half-Yearly" },
  { id: "yearly", label: "Yearly" },
];

function BasicInformation({
  t,
  control,
  errors,
  setValue,
  watch,
  banners,
  setBanners,
  setCroppedImg,
  croppedImg,
  getAudience,
  adv_id,
}) {
  const [adTypeOptions, setAdTypeOptions] = useState([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [modalData, setModalData] = useState({ data: "", type: "" });
  const [storeLoading, setStoreLoading] = useState(false);
  const [debounceTime, setDebounceTime] = useState(null);
  const [storeOptions, setStoreOptions] = useState([]);
  const [filterLoading, setFilterLoading] = useState(false);
  const [singleBanner, setSingleBanner] = useState([]);
  const [bannerStyles, setBannerStyles] = useState();
  const [selectedAspectRatio, setSelectedAspectRatio] = useState({
    width: "",
    height: "",
  });
  const [showCropperModal, setShowCropperModal] = useState(false);
  const [showDeleteAlert, setShowDeleteAlert] = useState(false);
  const [bannerLoaded, setBannerLoaded] = useState(false);

  const searchStores = (searchedText) => {
    if (!searchedText) {
      setStoreLoading(false);
      setStoreOptions([]);
      return;
    } else {
      if (debounceTime) {
        clearTimeout(debounceTime);
      }
      setDebounceTime(
        setTimeout(() => {
          apiService
            .searchStores(searchedText)
            .then((res) => {
              if (res?.code == 200) {
                const temp = [];
                res?.data?.forEach((item) => {
                  temp.push({ id: item?.id, label: item?.business_name });
                });
                setStoreOptions(temp);
              }
            })
            .catch((error) => console.log(error))
            .finally(() => setStoreLoading(false));
        }, 1000),
      );
    }
  };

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

  useEffect(() => {
    getAdvertisementType();
    if (watch("banners").length > 0 && watch("banners")[0]?.url !== "") {
      const videoElement = document.createElement("video");
      videoElement.src = watch("banners")[0]?.url;
      videoElement.onloadedmetadata = () => {
        const videoDuration = Math.round(videoElement.duration);
        setValue("video_duration", videoDuration);
      };
    }
    if (watch("thumbnail")) {
      setValue("ad_video_thumbnail", watch("thumbnail"));
    }
  }, []);

  const handleKeyPress = (event) => {
    if (event.key === "-" || event.key === "e" || event.key === "E") {
      event.preventDefault();
    }
  };

  const getAdRate = async (adType) => {
    await apiService
      .getCommissionRate(adType)
      .then((res) => {
        if (res?.data?.status == 200) {
          const view_ad_rate = res?.data?.data?.find(
            (item) => item?.action_type == "view",
          );
          setValue("view_ad.admin_fee", view_ad_rate?.admin_fee);
          setValue("view_ad.customer_commission", view_ad_rate?.customer_fee);
          const view_ad_admin_percent =
            (view_ad_rate?.admin_fee / view_ad_rate?.amount) * 100;
          const view_ad_customer_percent =
            (view_ad_rate?.customer_fee / view_ad_rate?.amount) * 100;
          setValue("view_ad.admin_percent", view_ad_admin_percent);
          setValue("view_ad.customer_percent", view_ad_customer_percent);

          if (adType == "Video") {
            const duration = watch("video_duration");
            const commission = view_ad_rate?.amount * duration;
            setValue("commission", commission?.toFixed(2) || 0);
            setValue("view_ad.rate", commission?.toFixed(2) || 0);
            setValue("view_ad_amount", view_ad_rate?.amount);
          } else {
            setValue("commission", view_ad_rate?.amount);
            setValue("view_ad.rate", view_ad_rate?.amount);
          }

          const share_ad_rate = res?.data?.data?.find(
            (item) => item?.action_type == "share",
          );
          setValue("share_ad.admin_fee", share_ad_rate?.admin_fee);
          setValue("share_ad.customer_commission", share_ad_rate?.customer_fee);
          const share_ad_admin_percent =
            (share_ad_rate?.admin_fee / share_ad_rate?.amount) * 100;
          const share_ad_customer_percent =
            (share_ad_rate?.customer_fee / share_ad_rate?.amount) * 100;
          setValue("share_ad.admin_percent", share_ad_admin_percent);
          setValue("share_ad.customer_percent", share_ad_customer_percent);
          if (adType == "Video") {
            const duration = watch("video_duration");
            const share_ad_amount = share_ad_rate?.amount * duration;
            setValue("share_ad.rate", share_ad_amount?.toFixed(2) || 0);
          } else {
            setValue("share_ad.rate", share_ad_rate?.amount);
          }
          setValue("share_ad.type", adType);
          setValue("view_ad.type", adType);
        }
      })
      .catch((error) => console.log(error));
  };

  const handleChangeAdType = (item) => {
    const is_exist = banners?.some((banner) => banner?.primary_key);
    if (is_exist) {
      setShowDeleteAlert(true);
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

      if (sizeInMb > 250) {
        store.dispatch(
          showMessage({
            message: t("BANNERVIDEOSIZE"),
            variant: "error",
          }),
        );
      } else {
        if (adType == "Banner") {
          let temp = [{ url: file }];
          setBanners(temp);
          setValue("banners", temp);
          setBannerLoaded(false);
          setShowCropperModal(true);
        } else if (adType == "Banners") {
          let temp = [...banners];
          temp.push({ url: file });
          let tempData = [{ url: file }];
          setBanners(temp);
          setSingleBanner(tempData);
          setValue("banners", temp);
          setBannerLoaded(false);
          setShowCropperModal(true);
        } else {
          const videoElement = document.createElement("video");
          videoElement.src = URL.createObjectURL(file);
          videoElement.onloadedmetadata = () => {
            const videoDuration = Math.round(videoElement.duration);
            setValue("video_duration", videoDuration);
            getAdRate("Video");
            if (videoDuration < 6) {
              store.dispatch(
                showMessage({
                  message: t("VIDOEGREATER"),
                  variant: "error",
                }),
              );
            } else if (videoDuration >= 6) {
              let temp = [{ url: file }];
              setBanners(temp);
              setValue("banners", temp);
              setBannerLoaded(false);
              let videoRes = {
                width: Math.ceil(videoElement.videoWidth),
                height: Math.ceil(videoElement.videoHeight),
              };

              setValue("ads_img_details", videoRes);
            }
            URL.revokeObjectURL(videoElement.src);
          };
        }
      }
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
          const updated = watch("banners")?.filter(
            (el) => el?.primary_key != modalData?.data?.primary_key,
          );
          setBanners(updated);
          setValue("banners", updated);
          setCroppedImg(updated);
          setShowDeleteModal(false);
          store.dispatch(
            showMessage({ message: res?.message, variant: "success" }),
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
      const { naturalWidth, naturalHeight } = event?.target;
      const obj = {
        width: naturalWidth,
        height: naturalHeight,
      };
      setValue("ads_img_details", obj);
      setBannerLoaded(true);
    }
  }

  return (
    <React.Fragment>
      <CommonActionModal
        open={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title={t("DELETECONFIRMATION")}
        content={t("DELETECONFIRMATIONFILE")}
        actions={
          <>
            <Button onClick={() => setShowDeleteModal(false)}>{t("NO")}</Button>
            <Button
              disabled={filterLoading ? true : false}
              onClick={handleDeleteFilters}
            >
              {t("YES")}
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
              {t("PREVIOUSBANNERDELETE")}
            </Typography>
            <div className="mt-20 flex justify-center">
              <Button
                size="small"
                color="secondary"
                variant="contained"
                onClick={() => setShowDeleteAlert(false)}
              >
                {t("OK")}
              </Button>
            </div>
          </div>
        }
      />

      <Card className="py-16">
        <CardContent>
          <div className="grid sm:grid-cols-2 pt-28 gap-10">
            <Controller
              name="advertisement_screen"
              defaultValue=""
              control={control}
              render={({ field: { onChange, value } }) => (
                <Autocomplete
                  onChange={(_, item) => {
                    onChange(item);
                    setValue("ad_type", { id: "", label: "" });
                  }}
                  value={value}
                  disabled={adv_id}
                  options={[
                    { id: "InApp", label: "In App" },
                    { id: "DigitalScreen", label: "Digital Screen" },
                  ]}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label={"Advertisement Segment"}
                      error={errors?.advertisement_screen || ""}
                      helperText={
                        errors?.advertisement_screen?.id?.message || ""
                      }
                    />
                  )}
                />
              )}
            />

            {watch("advertisement_screen")?.id === "DigitalScreen" && (
              <Box>
                <Controller
                  defaultValue=""
                  control={control}
                  name="screen_ads_duration"
                  render={({ field: { onChange, value } }) => (
                    <Autocomplete
                      value={value}
                      disableClearable
                      options={screenDurationOptions}
                      onChange={(_, item) => onChange(item)}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label={"Ad Duration"}
                          error={errors?.screen_ads_duration?.id?.message}
                          helperText={
                            errors?.screen_ads_duration?.id?.message || ""
                          }
                        />
                      )}
                    />
                  )}
                />
              </Box>
            )}

            <div className="mx-4  mb-16">
              <Controller
                name="store_id"
                defaultValue=""
                control={control}
                render={({ field: { onChange, value } }) => (
                  <Autocomplete
                    onChange={(event, item) => {
                      onChange(item);
                      setValue("store_id", item);
                    }}
                    onInputChange={(event, newInputValue) => {
                      if (event?.target.value === newInputValue) {
                        setStoreLoading(true);
                        searchStores(newInputValue);
                      }
                    }}
                    loading={Boolean(storeLoading)}
                    value={value}
                    disablePortal={true}
                    options={storeOptions}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label={t("BUSINESSES")}
                        error={errors?.store_id || ""}
                        helperText={errors?.store_id?.id?.message || ""}
                      />
                    )}
                  />
                )}
              />
            </div>

            <div className="mx-4  mb-16">
              <Controller
                name="ad_type"
                defaultValue=""
                control={control}
                render={({ field: { onChange, value } }) => (
                  <Autocomplete
                    onChange={(event, item) => {
                      handleChangeAdType(item);
                      getAudience();
                    }}
                    value={value}
                    disablePortal={true}
                    options={adTypeOptions?.filter((e) => {
                      if (
                        watch("advertisement_screen")?.id === "DigitalScreen" &&
                        e?.id !== "Banners"
                      ) {
                        return e;
                      } else if (
                        watch("advertisement_screen")?.id === "InApp"
                      ) {
                        return e;
                      }
                    })}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label={t("ADTYPE")}
                        error={errors?.ad_type || ""}
                        helperText={errors?.ad_type?.id?.message || ""}
                      />
                    )}
                  />
                )}
              />
            </div>

            <Controller
              name="commission"
              defaultValue=""
              control={control}
              render={({ field: { onChange, value } }) => (
                <TextField
                  className="mx-4 mb-16"
                  label={t("ADRATE")}
                  type="number"
                  InputProps={{
                    onKeyPress: handleKeyPress,
                  }}
                  variant="outlined"
                  onChange={(e) => {
                    onChange(e.target.value);
                    setValue("customer_commission", 0);
                    setValue("admin_fee", 0);
                    const total_budget = e.target.value * watch("viewers");
                    setValue("total_budget", total_budget);
                    setValue("commission", e.target.value);
                  }}
                  value={value}
                  error={errors?.commission || ""}
                  helperText={errors?.commission?.message || ""}
                />
              )}
            />

            {watch("ad_type")?.id == "Video" && (
              <div className="text-gray-800 mx-4">
                <Typography className="font-medium">
                  {t("VIDEOSIZE")}: 250mb/.mp4
                </Typography>
                <Typography className="font-medium mt-2">
                  {t("VIDEODURATION")}: {watch("video_duration")} seconds
                </Typography>
                <Typography className="font-medium mt-2">
                  {t("RATE")}: ₹
                  {watch("commission")
                    ? parseFloat(
                        watch("video_duration") * watch("commission"),
                      )?.toFixed(2)
                    : ""}{" "}
                  per view @ ₹{watch("commission") ? watch("commission") : 0}{" "}
                  per second.
                </Typography>
              </div>
            )}

            <Controller
              name="customer_commission"
              defaultValue=""
              control={control}
              render={({ field: { onChange, value } }) => (
                <TextField
                  className="mx-4  mb-16"
                  label={t("CUSTOMERCOMMISSION")}
                  type="number"
                  variant="outlined"
                  onChange={(e) => {
                    onChange(e.target.value);
                    handleCustomerCommission(e.target.value);
                    if (e.target.value <= Number(watch("commission"))) {
                      const admin_fee =
                        parseFloat(watch("commission")) -
                          parseFloat(e.target.value) || 0;
                      setValue("admin_fee", admin_fee?.toFixed(2));
                    } else {
                      setValue(
                        "admin_fee",
                        Number(watch("commission"))?.toFixed(2),
                      );
                    }
                  }}
                  value={value}
                  InputProps={{
                    onKeyPress: handleKeyPress,
                  }}
                  error={errors?.customer_commission || ""}
                  helperText={errors?.customer_commission?.message || ""}
                />
              )}
            />

            <Controller
              name="admin_fee"
              defaultValue=""
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  className="mx-4 mb-16"
                  label={t("ADMINFEE")}
                  type="number"
                  InputProps={{
                    onKeyPress: handleKeyPress,
                  }}
                  disabled
                  variant="outlined"
                  error={errors?.admin_fee || ""}
                  helperText={errors?.admin_fee?.message || ""}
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
                  className="mx-4 mb-16"
                  label={t("CAMPAIGNNAME")}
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
                  className="mx-4  mb-16"
                  label={t("CAMPAIGNDESCRIPTION")}
                  type="text"
                  variant="outlined"
                  error={errors?.campaign_description || ""}
                  helperText={errors?.campaign_description?.message || ""}
                />
              )}
            />
          </div>

          <div className="pb-28">
            {watch("ad_type")?.id === "Video" ? (
              <Typography
                variant="caption"
                className="text-gray-600 py-6 mb-16 ps-4"
              >
                {t("BANNERVIDEO")}
              </Typography>
            ) : (
              <Typography
                variant="caption"
                className="text-gray-600 py-6 mb-16 ps-4"
              >
                {t("BANNERIMAGE")}
              </Typography>
            )}

            {watch("ad_type")?.id &&
              (watch("ad_type")?.id == "Banners"
                ? banners?.length < 2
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
                    onClick={(e) => (e.target.value = null)}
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
                    {croppedImg?.[0]?.primary_key ? (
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
                          {t("REMOVE")}
                        </Button>
                      </React.Fragment>
                    ) : (
                      <React.Fragment>
                        <Card className="my-16">
                          <CardContent>
                            <VideoThumbnail
                              className="mt-10 rounded-md"
                              videoUrl={URL.createObjectURL(banners?.[0]?.url)}
                              thumbnailHandler={(thumbnail) => {
                                console.log(thumbnail);
                                fetch(thumbnail)
                                  .then((res) => res.blob())
                                  .then((blob) => {
                                    const file = new File(
                                      [blob],
                                      banners?.[0]?.url?.name,
                                      {
                                        type: "image/png",
                                      },
                                    );
                                    const data = {
                                      ...watch("ads_img_details"),
                                    };
                                    data.thumbnail = file;
                                    setValue("ad_video_thumbnail", file);
                                  });
                              }}
                              renderThumbnail={false}
                              snapshotAtTime={6}
                            />

                            <video
                              src={
                                banners?.[0]?.primary_key
                                  ? banners?.[0]?.url
                                  : URL.createObjectURL(banners?.[0]?.url)
                              }
                              controls
                              className="h-auto max-h-[300px] rounded-md"
                            />

                            <Button
                              variant="contained"
                              className="mr-4 mt-8 primary-color"
                              onClick={() =>
                                handleRemoveMedia(
                                  URL.createObjectURL(banners[0]?.url),
                                  0,
                                )
                              }
                            >
                              {t("REMOVE")}
                            </Button>
                          </CardContent>
                        </Card>
                      </React.Fragment>
                    )}
                  </div>
                ) : watch("ad_type")?.id == "Banner" ? (
                  <>
                    {croppedImg?.length > 0 ? (
                      <div className="flex gap-16 ">
                        {croppedImg?.map((item, index) => {
                          return (
                            <Card className="p-4">
                              <CardContent>
                                <img
                                  key={index}
                                  src={
                                    item?.primary_key
                                      ? item?.url
                                      : URL.createObjectURL(item?.url)
                                  }
                                  onLoad={handleLoadImage}
                                  className="h-[20rem]   w-[20rem] border mt-6 object-contain rounded-md ml-4"
                                />
                                <Button
                                  variant="contained"
                                  className="mr-4 mt-8 primary-color"
                                  onClick={() => handleRemoveMedia(item, index)}
                                >
                                  {t("REMOVE")}
                                </Button>
                              </CardContent>
                            </Card>
                          );
                        })}
                      </div>
                    ) : (
                      <CropperModal
                        t={t}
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
                    )}
                  </>
                ) : (
                  <>
                    <div className="grid sm:grid-cols-2 gap-10">
                      {croppedImg?.length > 0 && (
                        <div className="flex gap-16">
                          {croppedImg?.map((item, index) => {
                            return (
                              <Card className="p-4">
                                <CardContent>
                                  <img
                                    key={index}
                                    src={
                                      item?.primary_key
                                        ? item?.url
                                        : URL.createObjectURL(item?.url)
                                    }
                                    onLoad={handleLoadImage}
                                    className="h-[20rem]   w-[20rem] border mt-6 object-contain rounded-md ml-4 my-4"
                                  />
                                  <Button
                                    variant="contained"
                                    className="mr-4 mt-8"
                                    color="secondary"
                                    onClick={() =>
                                      handleRemoveMedia(item, index)
                                    }
                                  >
                                    {t("REMOVE")}
                                  </Button>
                                </CardContent>
                              </Card>
                            );
                          })}
                        </div>
                      )}
                    </div>
                    {singleBanner?.length > 0 && (
                      <CropperModal
                        t={t}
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
                    )}
                  </>
                ))}
            </div>

            {banners?.length === 0 && errors?.banners && (
              <Typography className="mt-2 text-sm text-red-600">
                {errors?.banners?.message}
              </Typography>
            )}
          </div>
        </CardContent>
      </Card>
    </React.Fragment>
  );
}

export default BasicInformation;
