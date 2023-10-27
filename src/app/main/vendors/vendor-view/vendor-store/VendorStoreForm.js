import { Tab, Tabs, } from "@mui/material";
import Formsy from "formsy-react";
import React, { useEffect, useState } from "react";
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
import { useForm } from "react-hook-form";
import { VendorStoreSchema } from "./schema";
import { yupResolver } from "@hookform/resolvers/yup";
import BasicInformation from "./tabs/BasicInformation";
import AddressInformation from "./tabs/AddressInformation";
import BankInformation from "./tabs/BankInformation";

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
            setNoDataFound(true)
          }
          setValue("pincode", res?.data?.address?.pincode || "");
          setValue("country", res?.data?.address?.country || "");
          setValue("state", res?.data?.address?.state || "");
          setValue("city", res?.data?.address?.city || "");
          setValue("street_name", res?.data?.address?.street_name || "");
          setValue("tehsil", res?.data?.address?.tehsil || "");
          setValue("ward_no", res?.data?.address?.ward_no || "");
          setValue("sector", res?.data?.address?.sector || "");
          setValue("shop_no", res?.data?.address?.shop_no || "");
          setValue('street_name', res?.data?.address?.street_name || "");
          setValue("street_no", res?.data?.address?.street_no || "");
          setValue("business_mobile", res?.data?.user?.mobile)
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
          setValue('bank_name',res?.data?.bank?.bank_name);
          setValue('account_number',res?.data?.bank?.account_number);
          setValue('account_holder_name',res?.data?.bank?.account_holder_name);
          setValue('ifsc_code',res?.data?.bank?.ifsc_code)
          setValue("email", res?.data?.user?.email)
          setlink(res?.data?.business_logo_src);
        }
      })
      .catch(error => console.log(error))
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
                    <BasicInformation store_id={store_id} setValue={setValue} errors={errors} control={control} />
                  </div>

                  <div className={tabValue !== 1 ? "hidden" : ""}>
                    <AddressInformation areaOptions={areaOptions} handleSelectArea={handleSelectArea} handleSearchLocation={handleSearchLocation} setValue={setValue} errors={errors} control={control} />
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
                    <BankInformation control={control} errors={errors} />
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
