import FuseLoading from "@fuse/core/FuseLoading/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import FuseWebCam from "@fuse/core/FuseWebcam/FuseWebcam";
import FuseUploadAvatar from "@fuse/core/formsy/FuseUploadAvatar";
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound";
import { useForm } from "react-hook-form";
import {
  Tab,
  Tabs,
  TextField,
  Autocomplete,
} from "@mui/material";
import { showMessage } from "app/store/fuse/messageSlice";
import store from "app/store/index";
import Formsy from "formsy-react";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import apiService from "src/app/services/apiService/apiService";
import commonUtils from "src/utils/commonUtils";
import { Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { VendorSchema } from "./schema";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import dayjs from "dayjs";

const defaultValues = {
  status: { id: "Active", label: "Active" },
  area: { id: "", label: "" },
}

function VendorForm() {
  const navigate = useNavigate();
  const { vendor_id } = useParams();
  const [loading, setLoading] = useState(false);
  const [noDataFound, setNoDataFound] = useState(false);
  const [tabValue, setTabValue] = useState(0);
  const [link, setlink] = useState();
  const [imageFile, setImageFile] = useState();
  const [areaOptions, setAreaOptions] = useState([])
  const [isUpload, setIsUpload] = useState(false);
  const [debounceTimeout, setDebounceTimeout] = useState(null);
  const {
    control, handleSubmit, setValue,
    watch, formState: { errors } }
    = useForm({
      mode: "onChange",
      defaultValues,
      resolver: yupResolver(VendorSchema)
    })

  const getVendorDetails = (id) => {
    setLoading(true);

    apiService
      .getVendorByID(id)
      .then((res) => {
        if (!res) {
          setNoDataFound(true)
        }
        setValue("name", res?.name)
        setValue("email", res?.email)
        setValue("mobile", res?.mobile)
        setValue("status", { id: res?.status, label: res?.status })
        setValue("address", res?.address?.address)
        setValue("pincode", res?.address?.pincode)
        setValue("state", res?.address?.state)
        setValue("city", res?.address?.city)
        setValue("bank_name", res?.bank_detail?.bank_name)
        setValue("account_number", res?.bank_detail?.account_number)
        setValue("account_holder_name", res?.bank_detail?.account_holder_name)
        setValue("ifsc_code", res?.bank_detail?.ifsc_code)
        setValue("pancard_no", res?.pancard_no)
        setValue("aadhar_no", res?.aadhar_no)
        setValue("dob", dayjs(res?.dob))
        setlink(res.profile_src);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (vendor_id) {
      getVendorDetails(vendor_id);
      setValue("vendor_id", vendor_id)
    }
  }, []);

  function handleChangeTab(event, value) {
    setTabValue(value);
  }

  const changeImage = (url, data) => {
    setlink(url);
    setValue("profile_image", data)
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

  const onSubmit = (data) => {
    setLoading(true)
    const _form = new FormData()
    _form.append("whatsapp_mobile", data?.mobile);

    for (const key in data) {
      if (key == 'status' || key == 'area') {
        _form.append(key, data[key]?.id)
      } else if (key == 'profile_image' && isUpload) {
        _form.append(key, data[key])
      } else if (key == 'dob') {
        _form.append(key, dayjs(data?.dob).format("YYYY-MM-DD"))
      } else {
        _form.append(key, data[key])
      }
    }

    if (!vendor_id) {
      apiService.addVendor(_form)
        .then((res) => {
          if (res?.data?.code === 200) {
            store.dispatch(showMessage({ message: res?.data?.message, variant: "success" }))
            navigate("/apps/vendor/list");
          }
        })
        .catch(error => console.log(error))
        .finally(() => setLoading(false));
    } else {
      _form.append("_method", "PUT")
      apiService.updateVendor(vendor_id, _form)
        .then((res) => {
          if (res?.data?.code === 200) {
            store.dispatch(showMessage({ message: res?.data?.message, variant: "success" }))
            navigate("/apps/vendor/list");
          }
        })
        .catch(error => console.log(error))
        .finally(() => setLoading(false));
    }
  }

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
            redirectUrl={"/apps/vendor/list"}
            title={"Vendor"}
            id={vendor_id}
            loading={loading}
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
                <Tab className="h-64" label="Basic Information" />
                <Tab className="h-64" label="Address Information" />
                <Tab className="h-64" label="Avatar" />
                <Tab className="h-64" label="Bank Information" />
                <Tab className="h-64" label="KYC Information" />
              </Tabs>
              <div className="p-16 sm:p-24 max-w-3xl">
                <Formsy
                  onValidSubmit={handleSubmit(onSubmit)}
                  className="flex flex-col justify-center w-full"
                >
                  <div className={tabValue !== 0 ? "hidden" : ""}>
                    <div className="grid gap-10 lg:grid-cols-2">
                      <Controller
                        name="name"
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            className="mx-4 mt-8 mb-16"
                            type="text"
                            name="name"
                            label="Name"
                            error={errors?.name?.message || ""}
                            helperText={errors?.name?.message || ""}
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
                        name="mobile"
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            className="mx-4 mt-8 mb-16"
                            type="number"
                            label="Mobile"
                            error={errors?.mobile?.message || ""}
                            helperText={errors?.mobile?.message || ""}
                          />
                        )}
                      />

                      <Controller
                        name="dob"
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                          <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DemoContainer components={["DatePicker", "DatePicker"]}>
                              <DatePicker
                                className="w-full"
                                {...field}
                                format="YYYY-MM-DD"
                                label="Date of Birth"
                                slotProps={{
                                  textField: {
                                    helperText: errors?.dob?.message || "",
                                    error: errors?.dob?.message || "",
                                  },
                                }}
                              />
                            </DemoContainer>
                          </LocalizationProvider>
                        )}
                      />

                      {!vendor_id && (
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

                      {!vendor_id && (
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
                        name="profile_image"
                        value={link || watch('profile_image')}
                        src={link || watch('profile_image')}
                        onFileChange={changeImage}
                        required
                        serverError={errors?.link}
                      />
                    </div>
                  </div>

                  <div className={tabValue !== 3 ? "hidden" : ""}>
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

                  <div className={tabValue !== 4 ? "hidden" : ""}>
                    <div className="grid gap-10 lg:grid-cols-2">
                      <Controller
                        name="aadhar_no"
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            className="mx-4 mt-8 mb-16"
                            type="text"
                            label="Aadhar Number"
                            error={errors?.aadhar_no?.message || ""}
                            helperText={errors?.aadhar_no?.message || ""}
                          />
                        )}
                      />

                      <Controller
                        name="pancard_no"
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            className="mx-4 mt-8 mb-16"
                            type="text"
                            label="PAN Number"
                            error={errors?.pancard_no?.message || ""}
                            helperText={errors?.pancard_no?.message || ""}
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

export default VendorForm;
