import {
  Tab,
  Tabs,
  useTheme,
  TextField,
  Autocomplete,
} from "@mui/material";
import Formsy from "formsy-react";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import apiService from "src/app/services/apiService/apiService";
import commonUtils from "src/utils/commonUtils";
import FuseLoading from "@fuse/core/FuseLoading/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import store from "app/store/index";
import FuseWebCam from "@fuse/core/FuseWebcam/FuseWebcam";
import FuseUploadAvatar from "@fuse/core/formsy/FuseUploadAvatar";
import clsx from "clsx";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound";
import { Controller, useForm } from "react-hook-form";
import { VendorStoreSchema } from "./schema";
import { yupResolver } from "@hookform/resolvers/yup";

const defaultValues = {
  status: { id: "Active", label: "Active" },
  area: { id: "", label: "" }
}

function VendorStoreForm() {
  const navigate = useNavigate();
  const { store_id } = useParams();
  const [noDataFound, setNoDataFound] = useState(false);
  const [loading, setLoading] = useState(false);
  const [tabValue, setTabValue] = useState(0);
  const [link, setlink] = useState();
  const [imageFile, setImageFile] = useState();
  const [areaOptions, setAreaOptions] = useState([])
  const [debounceTimeout, setDebounceTimeout] = useState(null);
  const [isUpload, setIsUpload] = useState(false);
  const current_vendor_id = localStorage.getItem("current_vendor_id");
  const {
    control, handleSubmit, setValue, watch, formState: { errors } } = useForm({
      mode: "onChange",
      defaultValues,
      resolver: yupResolver(VendorStoreSchema)
    })

  const handleNavigateBack = () => {
    navigate(-1);
  };

  function handleChangeTab(event, value) {
    setTabValue(value);
  }

  const changeImage = (url, data) => {
    setlink(url);
    setValue("business_logo_src", data)
    setIsUpload(true);
  };

  const onCaptureImage = (childData) => {
    var file = commonUtils.dataURLtoFile(childData, "img.png");
    setImageFile(file);
    setlink(URL.createObjectURL(file));
  };

  const handleSearchLocation = (query) => {
    if (query) {
      if (debounceTimeout) {
        clearTimeout(debounceTimeout);
      }
      setDebounceTimeout(
        setTimeout(() => {
          fetchLocations(query);
        }, 1000)
      );
    }
  };

  const fetchLocations = (query) => {
    apiService.getAddressByPincode(query).then(res => {
      if (res?.code == 200) {
        const temp = []
        res?.data[0]?.PostOffice?.map(item => {
          temp.push({ id: item?.Name, label: item?.Name, data: item })
        })

        setAreaOptions(temp)
      }
    }).catch(error => console.log(error))
  }

  const handleSelectArea = (data) => {
    setValue("state", data?.data?.State)
    setValue("city", data?.data?.District)
  }

  const getVendorStoreDetails = () => {
    setLoading(true);

    apiService
      .getVendorStoreByID(store_id)
      .then((res) => {
        if (res.code === 200) {
          if (!res?.data) {
            setNoData(true)
          }
          setValue("address", res?.data?.address?.address)
          setValue("city", res?.data?.address?.cities?.name)
          setValue("city", res?.data?.address?.states?.name)
          setValue("pincode", res?.data?.address?.pincode)
          setValue("business_mobile", res?.data?.business_mobile)
          setValue("business_name", res?.data?.business_name)
          setValue("business_type", res?.data?.business_type)
          setValue("gst_no", res?.data?.gst_no)
          setValue("monthly_turnover", res?.data?.monthly_turnover)
          setValue("working_days", res?.data?.working_days)
          setValue("working_time", res?.data?.working_time)
          setValue("account_number", res?.data?.account_number)
          setValue("account_holder_name", res?.data?.account_holder_name)
          setValue("bank_name", res?.data?.bank_name)
          setValue("ifsc_code", res?.data?.ifsc_code)
          setValue("email", res?.data?.email)
          setlink(res?.data?.business_logo_src);
        }
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (store_id) {
      getVendorStoreDetails();
      setValue("store_id", store_id)
    }
  }, []);

  const onSubmit = (data) => {
    setLoading(true);
    const _form = new FormData();
    _form.append('mobile', data?.business_mobile)
    _form.append('whatsapp_number', data?.business_mobile)

    for (const key in data) {
      if (key == 'status' || key == 'area' || key == 'working_days' || key == 'working_time') {
        _form.append(key, data[key]?.id)
      } else if (key == 'business_logo_src' && isUpload) {
        _form.append(key, data[key])
      } else {
        _form.append(key, data[key])
      }
    }

    if (store_id) {
      _form.append("id", store_id);

      apiService
        .updateVendorStore(_form)
        .then((res) => {
          if (res.code === 200) {
            navigate(-1);
            store.dispatch(showMessage({
              message: "Store Updated Successfully",
              variant: "success",
            }))
          }
        })
        .catch((error) => console.log(error))
        .finally(() => setLoading(false));
    } else {
      apiService
        .addVendorStore(current_vendor_id, _form)
        .then((res) => {
          if (res.code === 200) {
            navigate(-1);
            store.dispatch(showMessage({
              message: "Store Created Successfully",
              variant: "success",
            }))
          }
        })
        .catch((error) => console.log(error))
        .finally(() => setLoading(false));
    }
  };

  return noDataFound ? (
    <FuseNoDataFound title={"Data"} />
  ) : (
    <form onSubmit={handleSubmit(onSubmit)}>
      <FusePageCarded
        classes={{
          content: "flex",
          contentCard: "overflow-hidden",
          header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
        }}
        header={
          <CommonFormHeader
            title={"Store"}
            id={store_id}
            navigateBack={handleNavigateBack}
          />
        }
        content={
          loading ? (
            <FuseLoading />
          ) : (
            <>
              <Tabs
                value={tabValue}
                onChange={handleChangeTab}
                indicatorColor="secondary"
                textColor="secondary"
                variant="scrollable"
                scrollButtons="auto"
                classes={{ root: "w-full h-64 border-b-1" }}
              >
                <Tab
                  className={clsx(
                    "h-64",
                    errors?.business_name ||
                      errors?.email ||
                      errors?.password ||
                      errors?.business_type
                      ? "text-red-600"
                      : ""
                  )}
                  label="Basic Information"
                />
                <Tab
                  className={clsx(
                    "h-64",
                    errors?.address ||
                      errors?.state ||
                      errors?.city ||
                      errors?.pincode
                      ? "text-red-600"
                      : ""
                  )}
                  label="Address Information"
                />
                <Tab className="h-64" label="Avatar" />
                <Tab
                  className={clsx(
                    "h-64",
                    errors?.bank_name ||
                      errors?.account_number ||
                      errors?.account_holder_name ||
                      errors?.ifsc_code
                      ? "text-red-600"
                      : ""
                  )}
                  label="Bank Information"
                />
              </Tabs>

              <div className="p-16 sm:p-24 max-w-3xl">
                <Formsy
                  className="flex flex-col justify-center w-full"
                >
                  <div className={tabValue !== 0 ? "hidden" : ""}>
                    <div className="grid gap-10 lg:grid-cols-2">
                      <Controller
                        name="business_name"
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            className="mx-4 mt-8 mb-16"
                            type="text"
                            name="name"
                            label="Business Name"
                            error={errors?.business_name?.message || ""}
                            helperText={errors?.business_name?.message || ""}
                          />
                        )}
                      />

                      <Controller
                        name="email"
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            className="mx-4 mt-8 mb-16"
                            type="text"
                            label="Email"
                            error={errors?.email?.message || ""}
                            helperText={errors?.email?.message || ""}
                          />
                        )}
                      />

                      <Controller
                        name="business_mobile"
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            className="mx-4 mt-8 mb-16"
                            type="number"
                            label="Mobile"
                            error={errors?.business_mobile?.message || ""}
                            helperText={errors?.business_mobile?.message || ""}
                          />
                        )}
                      />

                      {!store_id && (
                        <Controller
                          name="password"
                          defaultValue=""
                          control={control}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              className="mx-4 mt-8 mb-16"
                              type="password"
                              label="Password"
                              error={errors?.password?.message || ""}
                              helperText={errors?.password?.message || ""}
                            />
                          )}
                        />
                      )}

                      {!store_id && (
                        <Controller
                          name="password_confirmation"
                          defaultValue=""
                          control={control}
                          render={({ field }) => (
                            <TextField
                              {...field}
                              className="mx-4 mt-8 mb-16"
                              type="password"
                              label="Password Confirmation"
                              error={errors?.password_confirmation?.message || ""}
                              helperText={errors?.password_confirmation?.message || ""}
                            />
                          )}
                        />
                      )}

                      <Controller
                        name="status"
                        defaultValue=""
                        control={control}
                        render={({ field: { onChange, value } }) => (
                          <Autocomplete
                            className="mx-4 mt-8 mb-16"
                            onChange={(event, item) => {
                              onChange(item);
                              setValue("status", item);
                            }}
                            value={value}
                            options={[
                              { id: "Active", label: "Active" },
                              { id: "Inactive", label: "Inactive" },
                            ]}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                label="Status"
                                error={errors?.status || ""}
                                helperText={errors?.status?.id?.message || ""}
                              />
                            )}
                          />
                        )}
                      />

                      <Controller
                        name="monthly_turnover"
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            className="mx-4 mt-8 mb-16"
                            type="text"
                            label="Monthly Turnover"
                            error={errors?.monthly_turnover?.message || ""}
                            helperText={errors?.monthly_turnover?.message || ""}
                          />
                        )}
                      />

                      <Controller
                        name="business_type"
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            className="mx-4 mt-8 mb-16"
                            type="text"
                            label="Business Type"
                            error={errors?.business_type?.message || ""}
                            helperText={errors?.business_type?.message || ""}
                          />
                        )}
                      />

                      <Controller
                        name="working_days"
                        defaultValue=""
                        control={control}
                        render={({ field: { onChange, value } }) => (
                          <Autocomplete
                            className="mx-4 mt-8 mb-16"
                            onChange={(event, item) => {
                              onChange(item);
                              setValue("working_days", item);
                            }}
                            value={value}
                            options={[
                              { id: "5 Days", label: "5 Days" },
                              { id: "6 Days", label: "6 Days" },
                            ]}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                label="Working Days"
                                error={errors?.working_days || ""}
                                helperText={errors?.working_days?.id?.message || ""}
                              />
                            )}
                          />
                        )}
                      />

                      <Controller
                        name="working_time"
                        defaultValue=""
                        control={control}
                        render={({ field: { onChange, value } }) => (
                          <Autocomplete
                            className="mx-4 mt-8 mb-16"
                            onChange={(event, item) => {
                              onChange(item);
                              setValue("working_time", item);
                            }}
                            value={value}
                            options={[
                              { id: "9 AM to 5 PM", label: "9 AM to 5 PM" },
                              { id: "9 AM to 6 PM", label: "9 AM to 6 PM" },
                              { id: "9 AM to 7 PM", label: "9 AM to 7 PM" },
                              { id: "10 AM to 7 PM", label: "9 AM to 6 PM" },
                            ]}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                label="Working Time"
                                error={errors?.working_time || ""}
                                helperText={errors?.working_time?.id?.message || ""}
                              />
                            )}
                          />
                        )}
                      />

                      <Controller
                        name="gst_no"
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            className="mx-4 mt-8 mb-16"
                            type="text"
                            label="GST Number"
                            error={errors?.gst_no?.message || ""}
                            helperText={errors?.gst_no?.message || ""}
                          />
                        )}
                      />
                    </div>
                  </div>

                  <div className={tabValue !== 1 ? "hidden" : ""}>
                    <div className="grid lg:grid-cols-2 gap-10">
                      <Controller
                        name="address"
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            className="mx-4 mt-8 mb-16"
                            type="text"
                            label="Address"
                            error={errors?.address?.message || ""}
                            helperText={errors?.address?.message || ""}
                          />
                        )}
                      />

                      <Controller
                        name="pincode"
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            className="mx-4 mt-8 mb-16"
                            type="number"
                            label="PIN Code"
                            onChange={(e) => {
                              field.onChange(e)
                              handleSearchLocation(e.target.value)
                            }}
                            error={errors?.pincode?.message || ""}
                            helperText={errors?.pincode?.message || ""}
                          />
                        )}
                      />

                      <Controller
                        name="area"
                        defaultValue=""
                        control={control}
                        render={({ field: { onChange, value } }) => (
                          <Autocomplete
                            className="mx-4 mt-8 mb-16"
                            onChange={(event, item) => {
                              onChange(item);
                              setValue("area", item);
                              handleSelectArea(item)
                            }}
                            value={value}
                            options={areaOptions}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                label="Area"
                                error={errors?.area?.id || ""}
                                helperText={errors?.area?.id?.message || ""}
                              />
                            )}
                          />
                        )}
                      />

                      <Controller
                        name="state"
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            className="mx-4 mt-8 mb-16"
                            type="text"
                            label="State"
                            disabled
                            error={errors?.state?.message || ""}
                            helperText={errors?.state?.message || ""}
                          />
                        )}
                      />

                      <Controller
                        name="city"
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            className="mx-4 mt-8 mb-16"
                            type="text"
                            label="City"
                            disabled
                            error={errors?.city?.message || ""}
                            helperText={errors?.city?.message || ""}
                          />
                        )}
                      />
                    </div>
                  </div>

                  <div className={tabValue !== 2 ? "hidden" : ""}>
                    <div className="m-10">
                      <FuseWebCam onCaptureImage={onCaptureImage} />
                    </div>
                    <div className="grid grid-cols-1">
                      <FuseUploadAvatar
                        name="business_logo_src"
                        value={link || watch("business_logo_src")}
                        src={link || watch("business_logo_src")}
                        onFileChange={changeImage}
                        required
                        serverError={errors?.link}
                      />
                    </div>
                  </div>

                  <div className={tabValue != 3 ? 'hidden' : ""}>
                    <div className="grid gap-10 lg:grid-cols-2">
                      <Controller
                        name="bank_name"
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            className="mx-4 mt-8 mb-16"
                            type="text"
                            label="Bank Name"
                            error={errors?.bank_name?.message || ""}
                            helperText={errors?.bank_name?.message || ""}
                          />
                        )}
                      />

                      <Controller
                        name="account_number"
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            className="mx-4 mt-8 mb-16"
                            type="number"
                            label="Bank Account Number"
                            error={errors?.account_number?.message || ""}
                            helperText={errors?.account_number?.message || ""}
                          />
                        )}
                      />

                      <Controller
                        name="account_holder_name"
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            className="mx-4 mt-8 mb-16"
                            type="text"
                            label="Account Holder Name"
                            error={errors?.account_holder_name?.message || ""}
                            helperText={errors?.account_holder_name?.message || ""}
                          />
                        )}
                      />

                      <Controller
                        name="ifsc_code"
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            className="mx-4 mt-8 mb-16"
                            type="text"
                            label="IFSC Code"
                            error={errors?.ifsc_code?.message || ""}
                            helperText={errors?.ifsc_code?.message || ""}
                          />
                        )}
                      />
                    </div>
                  </div>
                </Formsy>
              </div>
            </>
          )
        }
      />
    </form>
  );
}

export default VendorStoreForm;
