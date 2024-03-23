import { Button, Tab, Tabs, } from "@mui/material";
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
import AddressInformation from "./tabs/KYCInformation";
import BankInformation from "./tabs/BankInformation";
import KYCInformation from "./tabs/KYCInformation";
import { debounce } from "lodash";
import Box from '@mui/material/Box';
const defaultValues = {
  status: { id: "Active", label: "Active" },
  area: { id: "", label: "" }
}
export const shift_options = [
  { id: "1 AM", label: "1 AM" },
  { id: "2 AM", label: "2 AM" },
  { id: "3 AM", label: "3 AM" },
  { id: "4 AM", label: "4 AM" },
  { id: "5 AM", label: "5 AM" },
  { id: "6 AM", label: "6 AM" },
  { id: "7 AM", label: "7 AM" },
  { id: "8 AM", label: "8 AM" },
  { id: "9 AM", label: "9 AM" },
  { id: "10 AM", label: "10 AM" },
  { id: "11 AM", label: "11 AM" },
  { id: "12 AM", label: "12 AM" },
  { id: "1 PM", label: "1 PM" },
  { id: "2 PM", label: "2 PM" },
  { id: "3 PM", label: "3 PM" },
  { id: "4 PM", label: "4 PM" },
  { id: "5 PM", label: "5 PM" },
  { id: "6 PM", label: "6 PM" },
  { id: "7 PM", label: "7 PM" },
  { id: "8 PM", label: "8 PM" },
  { id: "9 PM", label: "9 PM" },
  { id: "10 PM", label: "10 PM" },
  { id: "11 PM", label: "11 PM" },
  { id: "12 PM", label: "12 PM" },
];

export const weeks = [
  { id: "Mon", label: "Mon", group_id: "", selected: false },
  { id: "Tue", label: "Tue", group_id: "", selected: false },
  { id: "Wed", label: "Wed", group_id: "", selected: false },
  { id: "Thu", label: "Thu", group_id: "", selected: false },
  { id: "Fri", label: "Fri", group_id: "", selected: false },
  { id: "Sat", label: "Sat", group_id: "", selected: false },
  { id: "Sun", label: "Sun", group_id: "", selected: false },
];


function VendorStoreForm() {
  const navigate = useNavigate();
  const { store_id } = useParams();
  const [daysOptions, setDaysOption] = useState(weeks)
  const [noDataFound, setNoDataFound] = useState(false);
  const [loading, setLoading] = useState(false);
  const [tabValue, setTabValue] = useState(0);
  const [link, setlink] = useState();
  const [imageFile, setImageFile] = useState();
  const [areaOptions, setAreaOptions] = useState([])
  const [debounceTimeout, setDebounceTimeout] = useState(null);
  const [isUpload, setIsUpload] = useState(false);
  const current_vendor_id = localStorage.getItem("current_vendor_id");
  const [area, setArea] = useState([])
  const [data, setData] = useState(null)
  const [options, setOptions] = useState({
    monthly_turnover: [],
    type_of_ownership: [],
    type_of_registered_ownership: [],
    income_group: []
  })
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
          setData(res?.data)
          if (res.data?.address?.pincode) {
            getPincodes(res.data?.address?.pincode)
          }
          const parsed_first_shift = JSON.parse(
            res.data?.first_shift_working_time
          );
          const parsed_second_shift = JSON.parse(
            res.data?.second_shift_working_time
          );
          setValue("pincode", res?.data?.address?.pincode || "");
          setValue('gst_verification_status', res?.data?.gst_verification_status)
          setValue("area", res?.data?.address?.area ? { id: res?.data?.address?.area, label: res?.data?.address?.area } : '');
          setValue("country", res?.data?.address?.country || "");
          setValue("state", res?.data?.address?.state || "");
          setValue("city", res?.data?.address?.city || "");
          setValue("street_name", res?.data?.address?.street_name || "");
          setValue("tehsil", res?.data?.address?.tehsil || "");
          setValue("ward_no", res?.data?.address?.ward_no || "");
          setValue("sector", res?.data?.address?.sector || "");
          setValue("shop_no", res?.data?.address?.shop_no || "");
          setValue('street_name', res?.data?.address?.street_name || "");
          setValue('aadhar_no', res?.data?.vendor?.aadhar_no);
          if (res?.data?.is_default == 1) {
            setValue('pancard_no', res?.data?.vendor?.pancard_no)
          } else {
            setValue('pancard_no', res?.data?.user?.pancard_no)
          }
          setValue("gst_no", res?.data?.gst_no)
          setValue("street_no", res?.data?.address?.street_no || "");
          setValue("business_mobile", res?.data?.user?.mobile)
          setValue("business_name", res?.data?.business_name)
          setValue("business_type", res?.data?.business_type)
          setValue("monthly_turnover", res?.data?.monthly_turnover)
          setValue("working_days", res?.data?.working_days)
          setValue("working_time", res?.data?.working_time)
          setValue("account_number", res?.data?.account_number)
          setValue("account_holder_name", res?.data?.account_holder_name)
          setValue("bank_name", res?.data?.bank_name)
          setValue("ifsc_code", res?.data?.ifsc_code)
          setValue('bank_name', res?.data?.bank?.bank_name);
          setValue('account_number', res?.data?.bank?.account_number);
          setValue('account_holder_name', res?.data?.bank?.account_holder_name);
          setValue('ifsc_code', res?.data?.bank?.ifsc_code)
          setValue("long_description", res?.data?.long_description)
          setValue('type_of_ownership', { id: res?.data?.type_of_ownership?.id || "", label: res?.data?.type_of_ownership?.name || "" });
          setValue('type_of_registered_ownership', res?.data?.type_of_registered_ownership ? { id: res?.data?.type_of_registered_ownership, label: res?.data?.type_of_registered_ownership } : "");
          setValue('monthly_turnover', { id: res?.data?.monthly_turnover?.id || "", label: res?.data?.monthly_turnover?.name || "" })
          setlink(res?.data?.business_logo_src);
          setValue("first_shift_from", {
            id: parsed_first_shift?.from || "",
            label: parsed_first_shift?.from || "",
          });
          setValue("first_shift_to", {
            id: parsed_first_shift?.to || "",
            label: parsed_first_shift?.to || "",
          });
          setValue("second_shift_from", {
            id: parsed_second_shift?.from || "",
            label: parsed_second_shift?.from || "",
          });
          setValue("second_shift_to", {
            id: parsed_second_shift?.to || "",
            label: parsed_second_shift?.to || "",
          });
          const updatedDayOptions = daysOptions.map((item) => {
            const matchingSelectedDay = res?.data?.working_day?.find(
              (elem) => elem?.working_days === item?.label
            );
            if (matchingSelectedDay) {
              return {
                ...item,
                group_id: matchingSelectedDay?.id,
                selected: true,
              };
            } else {
              return item;
            }
          });
          setDaysOption(updatedDayOptions);
          setValue('business_nature', res?.data?.business_nature ? { id: res?.data?.business_nature, label: res?.data?.business_nature } : "")
          setValue('business_work_category', res?.data?.business_work_category ? { id: res?.data?.business_work_category, label: res?.data?.business_work_category } : "")
          setValue('business_category', res?.data?.business_category ? { id: res?.data?.business_category, label: res?.data?.business_category } : "")
        }
      })
      .catch(error => console.log(error))
      .finally(() => setLoading(false));
  };

  const getPincodes = debounce((e) => {
    const pincode = e;

    if (pincode) {
      apiService
        .getPincodeData(pincode)
        .then((res) => {
          if (res?.code === 200) {
            const temp = [];
            res?.data[0]?.PostOffice?.map((item) => {
              temp.push({
                id: item?.Name,
                label: item?.Name,
                state: item?.State,
                country: item?.Country,
                city: item?.District,
              });
            });
            setArea(temp);
          }
        })
        .catch((error) => console.log(error));
    }
  }, 1000);
  useEffect(() => {
    if (store_id) {
      getVendorStoreDetails();
      setValue("store_id", store_id)
    }
    getMetadata();
  }, []);

  const getMetadata = async () => {

    try {
      const array = ['monthly_turnover',
        'type_of_ownership',
        'type_of_registered_ownership',
        'income_group', 'business_type', 'business_nature', 'business_work_category']
      /*  for (const option of ) { */
      const res = await apiService.getMetaCategory('custom');
      if (res?.code === 200) {
        const temp = { ...options }
        res?.data?.data?.map(item => {
          const child = [];
          if (array.includes(item.type)) {
            item.childrens.forEach((ele) => {
              child.push({ id: ele.id, label: ele.name })
            })
            temp[item.type] = child
          }
        })
        // temp.sort((a, b) => a?.label?.localeCompare(b?.label))
        setOptions(temp);
      }
      /* } */
    } catch (error) {
      console.log(error);
    }
  }


  const onSubmit = (data) => {
    setLoading(true);
    const _form = new FormData();
    delete data?.working_days;
    delete data?.working_time;
    delete data?.business_type;
    daysOptions.map((item, index) => {
      if (item?.group_id && !item?.selected) {
        _form.append(`working_days[${index}][day]`, item?.label);
      }
    });
    const first_shift_param = {
      from: data?.first_shift_from?.id,
      to: data?.first_shift_to?.id,
    };
    if (data?.first_shift_from?.id && data?.first_shift_to?.id) {
      _form.append(
        "first_shift_working_time",
        JSON.stringify(first_shift_param)
      );
    }
    const second_shift_param = {
      from: data?.second_shift_from?.id,
      to: data?.second_shift_to?.id,
    };
    if (data?.second_shift_from?.id && data?.second_shift_to?.id) {
      _form.append(
        "second_shift_working_time",
        JSON.stringify(second_shift_param)
      );
    }
    for (const key in data) {

      if (key == 'status' || key == 'area' || key == 'working_days' || key == 'working_time' || key === 'monthly_turnover' || key === 'type_of_ownership' || key === 'type_of_registered_ownership' || key === 'income_group' || key === 'business_type' || key === 'business_nature' || key === 'business_work_category' || key === 'business_category') {
        _form.append(key, data[key]?.label)
      } else if (
        key === "first_shift_from" ||
        key === "first_shift_to" ||
        key === "second_shift_from" ||
        key === "second_shift_to"
      ) {
      } else if (key === "working_days") {
        const final = [...new Set(data[key])];
        final.map((item, index) => {
          _payload.append(`working_days[${index}][day]`, item);
        });
      } else if (key == 'business_logo_src' && isUpload) {
        _form.append(key, data[key])
      } else {
        _form.append(key, data[key])
      }
    }

    _form.append('step', tabValue === 0 ? 'business_details' : tabValue === 2 ? "bank_details" : '')
    if (store_id) {
      _form.append("id", store_id);

      apiService
        .updateVendorStore(_form)
        .then((res) => {
          if (res.code === 200) {
            navigate(-1);
            store.dispatch(showMessage({
              message: "Business Updated Successfully",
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
              message: "Business Created Successfully",
              variant: "success",
            }))
          }
        })
        .catch((error) => console.log(error))
        .finally(() => setLoading(false));
    }
  };
  const handleDaysChange = (item) => {
    if (item?.group_id) {
      if (selectedDayIds.includes(item?.group_id)) {
        removeWorkingDay(item?.group_id);
      }
      const updated = daysOptions.map((elem) => {
        if (elem?.group_id === item?.group_id) {
          return {
            ...elem,
            group_id: "",
          };
        }
        return elem;
      });
      setDaysOption(updated);
    } else {
      const updated = daysOptions.map((elem) => {
        if (elem?.label === item?.label) {
          return {
            ...elem,
            group_id: Math.random() * 10,
          };
        }
        return elem;
      });
      setDaysOption(updated);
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
            title={"Business"}
            hideSaveButton={true}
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
                  label="Business Information"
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
                  label="KYC Information"
                />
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
                    <BasicInformation handleDaysChange={handleDaysChange} shift_options={shift_options} daysOptions={daysOptions} options={options} area={area} getPincodes={getPincodes} onCaptureImage={onCaptureImage} changeImage={changeImage} link={link} watch={watch} store_id={store_id} setValue={setValue} errors={errors} control={control} />
                  </div>

                  <div className={tabValue !== 1 ? "hidden" : ""}>
                    <KYCInformation data={data} areaOptions={areaOptions} handleSelectArea={handleSelectArea} handleSearchLocation={handleSearchLocation} setValue={setValue} errors={errors} control={control} />
                  </div>


                  <div className={tabValue != 2 ? 'hidden' : ""}>
                    <BankInformation control={control} errors={errors} />
                  </div>
                </Formsy>
                <Button
                  className="whitespace-nowrap mx-4"
                  variant="contained"
                  color="secondary"
                  /* onClick={handleSubmit} */
                  type="submit"
                /* disabled={props?.loading ? true : false} */
                >
                  Save
                </Button>
              </div>
            </>
          )
        }
      />

    </form>
  );
}

export default VendorStoreForm;
