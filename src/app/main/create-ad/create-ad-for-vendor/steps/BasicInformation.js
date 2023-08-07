import FuseSvgIcon from "@fuse/core/FuseSvgIcon";
import {
  Autocomplete,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  FormGroup,
  TextField,
  Typography,
  lighten,
} from "@mui/material";
import { Controller } from "react-hook-form";
import apiService from "src/app/services/apiService/apiService";
import CancelIcon from "@mui/icons-material/Cancel";
import React, { useEffect, useState } from "react";
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice";
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers";

const add_type_options = [
  { id: "Banner", label: "Banner" },
  { id: "Banners", label: "Banners" },
  { id: "Video", label: "Video" },
];

function BasicInformation({
  control,
  errors,
  setValue,
  vendorOptions,
  watch,
  banners,
  setBanners,
}) {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [modalData, setModalData] = useState({ data: "", type: "" });
  const [storeOptions, setStoreOptions] = useState([]);
  const [loading, setLoading] = useState(false);

  const getStoreData = (id) => {
    apiService
      .getVendorStore(id)
      .then((res) => {
        if (res?.code == 200) {
          const temp = [];
          res?.data?.map((item) => {
            temp.push({ id: item?.store[0]?.id, label: item?.name });
          });
          setStoreOptions(temp);
        }
      })
      .catch((error) => console.log(error));
  };

  const handleVendorChange = (data) => {
    getStoreData(data?.id);
  };

  const getAdRate = async (adType) => {
    await apiService
      .getCommissionRate(adType)
      .then((res) => {
        if (res?.data?.status == 200) {
          const view_ad_rate = res?.data?.data?.find(
            (item) => item?.action_type == "view"
          );
          setValue("commission", view_ad_rate?.amount);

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

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      if (watch("ad_type")?.id == "Banners") {
        const temp = [...banners];
        temp.push(e.target.files[0]);
        setBanners(temp);
        setValue("banners", temp);
      } else {
        setValue("banners", [e.target.files[0]]);
        setBanners([e.target.files[0]]);
      }
    }
  };

  const handleRemoveMedia = (item, key) => {
    if (item?.primary_key) {
      setShowDeleteModal(true);
      setModalData({ data: item, type: "media" });
    } else {
      const updated = banners?.filter((item, index) => index !== key && item);
      setBanners(updated);
      setValue("banners", updated);
    }
  };

  const handleDeleteFilters = () => {
    setLoading(true);
    const _form = new FormData();
    _form.append("type", modalData?.type);
    _form.append("id", modalData?.data?.banner_id);

    apiService
      .deleteAdvertisementData(_form)
      .then((res) => {
        if (res?.code == 200) {
          const updated = banners?.filter(
            (item) => item?.banner_id != modalData?.data?.banner_id
          );
          setBanners(updated);
          setShowDeleteModal(false);
          store.dispatch(
            showMessage({ message: res?.message, variant: "success" })
          );
        }
      })
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  };

  return (
    <React.Fragment>
      <CommonActionModal
        open={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title={"Delete Confirmation"}
        content={"Are you sure you want to delete this?"}
        actions={
          <>
            <Button autoFocus onClick={() => setShowDeleteModal(false)}>
              No
            </Button>
            <Button
              disabled={loading ? true : false}
              onClick={handleDeleteFilters}
            >
              Yes
            </Button>
          </>
        }
      />

      <div className="grid gap-10 lg:grid-cols-2">
        <Controller
          name="vendor_id"
          defaultValue=""
          control={control}
          render={({ field: { onChange, value } }) => (
            <Autocomplete
              className="mx-4 mt-8 mb-16"
              onChange={(event, item) => {
                onChange(item);
                setValue("vendor_id", item);
                handleVendorChange(item);
              }}
              value={value}
              options={vendorOptions?.length ? vendorOptions : []}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Vendor"
                  error={errors?.vendor_id || ""}
                  helperText={errors?.vendor_id?.id?.message || ""}
                />
              )}
            />
          )}
        />

        <Controller
          name="store_id"
          defaultValue=""
          control={control}
          render={({ field: { onChange, value } }) => (
            <Autocomplete
              className="mx-4 mt-8 mb-16"
              onChange={(event, item) => {
                onChange(item);
                setValue("store_id", item);
              }}
              value={value}
              options={storeOptions?.length ? storeOptions : []}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Store"
                  error={errors?.store_id || ""}
                  helperText={errors?.store_id?.id?.message || ""}
                />
              )}
            />
          )}
        />

        <Controller
          name="ad_type"
          defaultValue=""
          control={control}
          render={({ field: { onChange, value } }) => (
            <Autocomplete
              className="mx-4 mt-8 mb-16"
              onChange={(event, item) => {
                onChange(item);
                setValue("ad_type", item);
                setValue("banners", []);
                setBanners([]);
                getAdRate(item?.id);
              }}
              value={value}
              options={add_type_options}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Ad Type"
                  error={errors?.ad_type || ""}
                  helperText={errors?.ad_type?.id?.message || ""}
                />
              )}
            />
          )}
        />

        <Controller
          name="commission"
          defaultValue=""
          control={control}
          render={({ field: { onChange } }) => (
            <TextField
              className="mx-4 mt-8 mb-16"
              label="Ad Rate (Cost per view)"
              type="number"
              variant="outlined"
              onChange={(e) => {
                onChange(e.target.value);
                setValue("customer_commission", 0);
                setValue("agent_fee", 0);
                setValue("admin_fee", 0);
              }}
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
              variant="outlined"
              onChange={(e) => {
                onChange(e.target.value);
                setValue("agent_fee", 0);
                setValue("admin_fee", 0);
              }}
              value={value}
              error={errors?.customer_commission || ""}
              helperText={errors?.customer_commission?.message || ""}
            />
          )}
        />

        <Controller
          name="agent_fee"
          defaultValue=""
          control={control}
          render={({ field: { onChange, value } }) => (
            <TextField
              className="mx-4 mt-8 mb-16"
              label="Agent Fee"
              type="number"
              variant="outlined"
              onChange={(e) => {
                onChange(e.target.value);
                const admin_fee =
                  Number(watch("commission")) -
                  Number(watch("customer_commission")) -
                  Number(e.target.value);

                setValue("admin_fee", admin_fee);
              }}
              value={value}
              error={errors?.agent_fee || ""}
              helperText={errors?.agent_fee?.message || ""}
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
              className="mx-4 mt-8 mb-16"
              label="Admin Fee"
              type="number"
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
              className="mx-4 mt-8 mb-16"
              label="Campaign Name"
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

      <div className="mt-5">
        <Controller
          name="isEndDate"
          defaultValue=""
          control={control}
          render={({ field }) => (
            <FormGroup {...field}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={watch("isEndDate") ? true : false}
                    onChange={(e) =>
                      setValue("isEndDate", e.target.checked ? true : false)
                    }
                  />
                }
                label={"Want to schedule the end date of campaign?"}
              />
            </FormGroup>
          )}
        />

        <div className="grid lg:grid-cols-2 gap-10">
          <Controller
            name="start_date"
            control={control}
            defaultValue=""
            render={({ field }) => (
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DemoContainer components={["DatePicker", "DatePicker"]}>
                  <DatePicker
                    className="w-full"
                    {...field}
                    format="YYYY-MM-DD"
                    label="Start Date"
                    slotProps={{
                      textField: {
                        helperText: errors?.start_date?.message || "",
                        error: errors?.start_date?.message || "",
                      },
                    }}
                  />
                </DemoContainer>
              </LocalizationProvider>
            )}
          />

          {watch("isEndDate") && (
            <Controller
              name="end_date"
              control={control}
              defaultValue=""
              render={({ field }) => (
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DemoContainer components={["DatePicker", "DatePicker"]}>
                    <DatePicker
                      className="w-full"
                      {...field}
                      format="YYYY-MM-DD"
                      label="End Date"
                      slotProps={{
                        textField: {
                          helperText: errors?.end_date?.message || "",
                          error: errors?.end_date?.message || "",
                        },
                      }}
                    />
                  </DemoContainer>
                </LocalizationProvider>
              )}
            />
          )}
        </div>
      </div>

      <div className="mt-5">
        <Controller
          name="isVote"
          defaultValue=""
          control={control}
          render={({ field }) => (
            <FormGroup {...field}>
              <FormControlLabel
                control={
                  <Checkbox
                    onChange={(e) =>
                      setValue("isVote", e.target.checked ? true : false)
                    }
                  />
                }
                label={"Enable for Vote"}
              />
            </FormGroup>
          )}
        />
      </div>

      <div className="mt-20">
        {watch("ad_type")?.id && (
          <div className="mt-5 grid max-w-3xl">
            <Box
              sx={{
                backgroundColor: (theme) =>
                  theme.palette.mode === "light"
                    ? lighten(theme.palette.background.default, 0.4)
                    : lighten(theme.palette.background.default, 0.02),
              }}
              component="label"
              htmlFor="button-file"
              className="productImageUpload flex items-center justify-center relative 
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

            <div className="grid lg:grid-cols-3">
              {banners?.length > 0 &&
                banners?.map((item, index) => {
                  return (
                    <div key={index} className="relative">
                      {watch("ad_type")?.id == "Video" ? (
                        <video
                          src={
                            item?.banner_id
                              ? item?.url
                              : URL.createObjectURL(item)
                          }
                          controls
                          className="h-[120px] w-[120px] rounded-md ml-4"
                        ></video>
                      ) : (
                        <img
                          src={
                            item?.banner_id
                              ? item?.url
                              : URL.createObjectURL(item)
                          }
                          className="h-[120px] w-[120px] rounded-md ml-4"
                        />
                      )}

                      <div
                        className="absolute bg-red-500 text-white 
                        text-sm font-medium rounded-full p-2 cursor-pointer"
                        style={{
                          top:
                            watch("ad_type")?.id == "Video" ? "16px" : "-8px",
                          left:
                            watch("ad_type")?.id == "Video" ? "100px" : "110px",
                        }}
                        onClick={() => handleRemoveMedia(item, index)}
                      >
                        <CancelIcon />
                      </div>
                    </div>
                  );
                })}
            </div>

            {errors?.banners &&
              (banners?.length == 0 || banners?.length > 3) && (
                <Typography className="mt-2 text-sm text-red-600">
                  {errors?.banners?.message}
                </Typography>
              )}
          </div>
        )}
      </div>
    </React.Fragment>
  );
}

export default BasicInformation;
