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
import BasicInformation from "./tabs/BasicInformation";
import AddressInformation from "./tabs/AddressInformation";
import BankInformation from "./tabs/BankInformation";
import KYCInformation from "./tabs/KYCInformation";

const defaultValues = {
  status: { id: "Active", label: "Active" },
  area: { id: "", label: "" },
}

function VendorForm() {
  const navigate = useNavigate();
  const [metaData, setMetaData] = useState({
    qualification: [],
    religion: [],
    gender: [],
    occupation: [],
    income_group: [],
  });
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

        if (res?.address?.pincode !== "") {
          fetchLocations(res?.address?.pincode)
        }
        console.log(res,'res')
        setValue("name", res?.name)
        setValue("email", res?.email)
        setValue("mobile", res?.mobile)
        setValue('area', res?.address !== null && res?.address?.area !== null ? { id: res?.address?.area, label: res?.address?.area } : "")
        setValue("status", { id: res?.status, label: res?.status })
        setValue("pincode", res?.address?.pincode || "");
        setValue("country", res?.address?.country || "");
        setValue("state", res?.address?.state || "");
        setValue("city", res?.address?.city || "");
        setValue("street_name", res?.address?.street_name || "");
        setValue("tehsil", res?.address?.tehsil || "");
        setValue("ward_no", res?.address?.ward_no || "");
        setValue("sector", res?.address?.sector || "");
        setValue("shop_no", res?.address?.shop_no || "");
        setValue('street_name', res?.address?.street_name || "");
        setValue("street_no", res?.address?.street_no || "");
        setValue("bank_name", res?.bank_detail?.bank_name)
        setValue("account_number", res?.bank_detail?.account_number)
        setValue("account_holder_name", res?.bank_detail?.account_holder_name)
        setValue("ifsc_code", res?.bank_detail?.ifsc_code)
        setValue("pancard_no", res?.pancard_no)
        setValue("aadhar_no", res?.aadhar_no)
        setValue('username', res?.username)
        setValue("dob", dayjs(res?.dob))
        setValue('gender', res?.gender !== null  ? { id: res?.gender, label: res?.gender } : "")
        setValue('religion', res?.religion !== null  ? { id: res?.religion, label: res?.religion } : "")
        setValue('marital_status', res?.marital_status !== null  ? { id: res?.marital_status, label: res?.marital_status } : "")
        setValue('language', res?.language !== null  ? { id: res?.language, label: res?.language } : "")
        setValue('occupation', res?.occupation !== null  ? { id: res?.occupation, label: res?.occupation } : "")
        setValue('qualification', res?.qualification !== null  ? { id: res?.qualification, label: res?.qualification } : "")
        setlink(res.profile_src);
      })
      .catch(error => console.log(error))
      .finally(() => setLoading(false));

  };
  useEffect(() => {
    if (vendor_id) {
      getVendorDetails(vendor_id);
      setValue("vendor_id", vendor_id)
    }
    getMetadata();
  }, []);


  const getMetadata = async () => {
    try {
      for (const option of ['qualification','religion','gender','occupation','income_group']) {
        const res = await apiService.getMetaCategory(option);
        if (res?.data?.status === 200) {
          const temp = []
          res?.data?.data[0]?.childrens?.map(item => {
            temp.push({ id: item?.id, parent_id: item?.parent_id, label: item?.name, childrens: item?.childrens })
          })
          setMetaData(prevData => ({
            ...prevData,
            [option]: temp
          }));
        }
      }
    } catch (error) {
      console.log(error);
    }
  }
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
      if (key == 'status' || key == 'area'||key==='qualification'||key==='gender'||key==='occupation'||key==='marital_status'||key==='language'||key==='religion') {
        _form.append(key, data[key]?.id)
      } else if (key == 'profile_image' && isUpload) {
        _form.append(key, data[key])
      } else if (key == 'dob') {
        _form.append(key, dayjs(data?.dob).format("YYYY-MM-DD"))
      } else if (key === 'username') {
        if (!vendor_id) {
          _form.append(key, data[key])
        }
      } else {

        _form.append(key, data[key])
      }
    }

    if (!vendor_id) {
      apiService.addVendor(_form)
        .then((res) => {
          if (res?.data?.code === 200) {
            store.dispatch(showMessage({ message: res?.data?.message, variant: "success" }))
            navigate("/apps/partner/list");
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
            navigate("/apps/partner/list");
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
            redirectUrl={"/apps/partner/list"}
            title={"Partner"}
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
                {/* <Tab className="h-64" label="Address Information" />
                <Tab className="h-64" label="Avatar" />
                <Tab className="h-64" label="Bank Information" />
                <Tab className="h-64" label="KYC Information" /> */}
              </Tabs>
              <div className="p-16 sm:p-24 max-w-3xl">
                <Formsy
                  onValidSubmit={handleSubmit(onSubmit)}
                  className="flex flex-col justify-center w-full"
                >
                  <div className={tabValue !== 0 ? "hidden" : ""}>
                    <BasicInformation metaData={metaData} control={control} errors={errors} setValue={setValue} vendor_id={vendor_id} />
                  </div>

                {/*   <div className={tabValue !== 1 ? "hidden" : ""}>
                    <AddressInformation areaOptions={areaOptions} control={control} errors={errors} handleSelectArea={handleSelectArea} handleSearchLocation={handleSearchLocation} setValue={setValue} />
                  </div> */}

                 {/*  <div className={tabValue !== 2 ? "hidden" : ""}>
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
                    <BankInformation errors={errors} control={control} />
                  </div>

                  <div className={tabValue !== 4 ? "hidden" : ""}>
                    <KYCInformation errors={errors} control={control} />
                  </div> */}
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
