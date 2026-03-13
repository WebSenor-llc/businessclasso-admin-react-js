import FuseLoading from "@fuse/core/FuseLoading";
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound";
import FusePageCarded from "@fuse/core/FusePageCarded";
import { yupResolver } from "@hookform/resolvers/yup";
import { Step, StepLabel, Stepper } from "@mui/material";
import { showMessage } from "app/store/fuse/messageSlice";
import store from "app/store/index";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import apiService from "src/app/services/apiService/apiService";
import { CreateAdForVendorSchema } from "../schema";
import AddOns from "../steps/AddOns";
import AdvertisementFilters from "../steps/AdvertisementFilters";
import BasicInformation from "../steps/BasicInformation";
import Preview from "../steps/Preview";
import RepeatAds from "../steps/RepeatAds";
import SubmitButtons from "./SubmitButtons";
import { defaultValues } from "./defaultValues";
import handleGetValues from "./handleGetValues";
import handleSetSubmit from "./handleSetSubmit";
import setAudienceQueries from "./setAudienceQueries";
import PaymentDialog from "../steps/PaymentDialog";
import { useTranslation } from "react-i18next";

const steps = [
  "BASICINFORMATION",
  "ADVERTISEMENTFILTERS",
  "REPEATADS",
  "SELECTADDONS",
  "PREVIEW",
];

const meta_options = [
  "occupation",
  "income_group",
  "religion",
  "gender",
  "interests",
  "business_nature",
  "business_category",
  "business_work_category",
  "type_of_ownership",
  "type_of_registered_ownership",
];

function CreateAdForVendor() {
  const { t } = useTranslation("create-adv");
  const navigate = useNavigate();
  const { vendor_ad_id } = useParams();
  const [loading, setLoading] = useState(false);
  const [noDataFound, setNoDataFound] = useState(false);
  const [adStatus, setAdStatus] = useState(null);
  const [activeStep, setActiveStep] = useState(0);
  const [vendorOptions, setVendorOptions] = useState([]);
  const [banners, setBanners] = useState([]);
  const [croppedImg, setCroppedImg] = useState([]);
  const [selectedGender, setSelectedGender] = useState([]);
  const [adData, setAdData] = useState(null);
  const [isPartnerFilters, setIsPartnerFilters] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [metaData, setMetaData] = useState({
    interests: [],
    religion: [],
    gender: [],
    occupation: [],
    income_group: [],
    business_nature: [],
    business_category: [],
    business_work_category: [],
    type_of_ownership: [],
    type_of_registered_ownership: [],
  });
  const {
    handleSubmit,
    setValue,
    control,
    watch,
    setError,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    defaultValues: defaultValues,
    resolver: yupResolver(CreateAdForVendorSchema),
  });

  const handleNext = () => {
    const isFilterStep = activeStep === 1;
    const isDigitalScreen =
      watch("advertisement_screen")?.id === "DigitalScreen";

    const newStep =
      isDigitalScreen && isFilterStep ? activeStep + 3 : activeStep + 1;

    setActiveStep(newStep);
    setValue("active_step", newStep);
  };

  const handleBack = () => {
    const isFinalStep = activeStep === 4;
    const isDigitalScreen =
      watch("advertisement_screen")?.id === "DigitalScreen";

    const newStep =
      isDigitalScreen && isFinalStep ? activeStep - 3 : activeStep - 1;

    setActiveStep(newStep);
    setValue("active_step", newStep);
  };

  const getAdvertisementType = (type) => {
    apiService
      .getAdvertisementType()
      .then((res) => {
        if (res?.code == 200) {
          const adTypeData = res?.data?.find(
            (item) => item?.name == type && item?.minimum_amount,
          );
          setValue("minimum_amount", parseInt(adTypeData?.minimum_amount));
        }
      })
      .catch((error) => console.log(error));
  };

  const getVendorData = (name) => {
    // setLoading(true);
    apiService
      .getVendorList(name)
      .then((res) => {
        if (res?.data?.code == 200) {
          const temp = [];
          res?.data?.data?.map((item) => {
            temp.push({
              id: item?.id,
              label: item?.name,
              wallet_balance: res?.data?.wallet_balance,
            });
          });
          setVendorOptions(temp);
        }
      })
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  };

  const getAdvertisementDetails = () => {
    setLoading(true);
    apiService
      .getAdvertisementById(vendor_ad_id)
      .then((res) => {
        if (!res?.data) {
          setNoDataFound(true);
        }
        setAdData(res?.data);
        setAdStatus(res?.data?.status);
        getAdvertisementType(res?.data?.ad_type);
        handleGetValues(
          res?.data,
          setValue,
          setBanners,
          setSelectedGender,
          setIsPartnerFilters,
        );
        const video_thumbnail = res?.data?.thumbnail_src;
        const tempImgArr = [];
        res?.data?.images?.map((item) => {
          if (item?.image_src?.includes(".mp4")) {
            tempImgArr.push({
              url: item?.image_src,
              primary_key: item?.id,
              thumbnail: video_thumbnail,
            });
          } else {
            tempImgArr.push({ url: item?.image_src, primary_key: item?.id });
          }
        });
        setCroppedImg(tempImgArr);
        if (res?.data?.ads_style) {
          setValue("ads_img_details", JSON.parse(res?.data?.ads_style));
        }
      })
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  };

  const getMetaCategoryData = async () => {
    setLoading(true);
    try {
      for (const option of meta_options) {
        const res = await apiService.getMetaCategory(option);
        if (res?.data?.status === 200) {
          const temp = [];
          res?.data?.data[0]?.childrens?.map((item) => {
            temp.push({
              id: item?.id,
              parent_id: item?.parent_id,
              label: item?.name,
              childrens: item?.childrens,
            });
          });
          temp.sort((a, b) => a?.label?.localeCompare(b?.label));
          setMetaData((prevData) => ({
            ...prevData,
            [option]: temp,
          }));
        }
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (vendor_ad_id) {
      getAdvertisementDetails();
    }
    getMetaCategoryData();
  }, []);

  const getAudience = () => {
    const query = setAudienceQueries(watch, selectedGender);
    apiService
      .audienceFilter(query)
      .then((res) => {
        if (res?.data?.status === 200) {
          if (res?.data?.data === 0) {
            store.dispatch(
              showMessage({
                message: t("AUDIENCENOTFOUND"),
                variant: "warning",
              }),
            );
          }
          setValue("viewers", res?.data?.data);
          const total_budget =
            parseFloat(watch("commission")) * res?.data?.data;
          setValue("total_budget", total_budget);
          setValue("user_budget", total_budget);
          setValue("user_view_limit", res?.data?.data);
          if (total_budget < watch("minimum_amount")) {
            setError("total_budget", {
              message: `Budget should be greater than ${watch(
                "minimum_amount",
              )}`,
            });
          }
        }
      })
      .catch((error) => console.log(error));
  };

  useEffect(() => {
    if (
      watch("selected_locations") ||
      selectedGender ||
      watch("occupation") ||
      watch("income_group") ||
      watch("religion") ||
      watch("interest") ||
      watch("business_category") ||
      watch("business_work_category") ||
      watch("business_nature") ||
      watch("type_of_ownership") ||
      watch("type_of_registered_ownership")
    ) {
      getAudience();
    }
  }, [
    watch("min_age"),
    watch("max_age"),
    watch("selected_locations"),
    selectedGender,
    watch("occupation"),
    watch("income_group"),
    watch("religion"),
    watch("interest"),
    watch("business_category"),
    watch("business_work_category"),
    watch("business_nature"),
    watch("type_of_ownership"),
    watch("type_of_registered_ownership"),
  ]);

  const onSubmit = (data, event) => {
    if (activeStep != 4) {
      handleNext();
    } else {
      setLoading(true);
      const _form = handleSetSubmit(data, event, banners, selectedGender);
      if (!vendor_ad_id) {
        apiService
          .createAdvertisement(_form)
          .then((res) => {
            if (res?.code == 200) {
              store.dispatch(
                showMessage({ message: res?.message, variant: "success" }),
              );
              setAdData(res?.data);
              setAdStatus(res?.data?.status);
              if (event?.nativeEvent.submitter.name == "draft") {
                navigate("/apps/advertisement/partner/list");
              } else {
                setShowPaymentModal(true);
              }
            }
          })
          .catch((error) => console.log(error))
          .finally(() => setLoading(false));
      } else {
        _form.append("_method", "PUT");
        apiService
          .updateAdvertisement(adData?.id, _form)
          .then((res) => {
            if (res?.code == 200) {
              store.dispatch(
                showMessage({ message: res?.message, variant: "success" }),
              );
              setAdData(res?.data);
              setAdStatus(res?.data?.status);
              if (event?.nativeEvent.submitter.name == "draft") {
                navigate("/apps/advertisement/partner/list");
              } else {
                setShowPaymentModal(true);
              }
            }
          })
          .catch((error) => console.log(error))
          .finally(() => setLoading(false));
      }
    }
  };

  return noDataFound ? (
    <FuseNoDataFound title="Data" />
  ) : (
    <React.Fragment>
      {showPaymentModal && (
        <PaymentDialog
          t={t}
          watch={watch}
          data={adData}
          show={showPaymentModal}
          adv_id={vendor_ad_id}
          setShow={setShowPaymentModal}
        />
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="">
        <FusePageCarded
          header={
            <CommonFormHeader
              hideSaveButton={true}
              title={t("ADVERTISEMENT")}
              navigateBack={() => {
                navigate(-1);
              }}
            />
          }
          content={
            loading ? (
              <FuseLoading />
            ) : (
              <>
                <div className="p-16 sm:p-24 ">
                  <div className="p-24 ">
                    <Stepper
                      activeStep={activeStep}
                      style={{ marginBottom: "20px" }}
                    >
                      {steps.map((item, index) => {
                        return (watch("advertisement_screen")?.id ===
                          "DigitalScreen" &&
                          item === "SELECTADDONS") ||
                          (watch("advertisement_screen")?.id ===
                            "DigitalScreen" &&
                            item === "REPEATADS") ? null : (
                          <Step
                            sx={{
                              "& .MuiStepLabel-root, & .MuiStepContent-root": {
                                cursor: "pointer!important",
                              },
                              "& .MuiStepContent-root": {
                                color: "text.secondary",
                                fontSize: 13,
                              },
                            }}
                            key={index}
                          >
                            <StepLabel
                              sx={{
                                "& .MuiSvgIcon-root": {
                                  color: "background.default",
                                  "& .MuiStepIcon-text": {
                                    fill: (_theme) =>
                                      _theme.palette.text.secondary,
                                  },
                                  "&.Mui-completed": {
                                    color: "secondary.main",
                                    "& .MuiStepIcon-text ": {
                                      fill: (_theme) =>
                                        _theme.palette.secondary.contrastText,
                                    },
                                  },
                                  "&.Mui-active": {
                                    color: "secondary.main",
                                    "& .MuiStepIcon-text ": {
                                      fill: (_theme) =>
                                        _theme.palette.secondary.contrastText,
                                    },
                                  },
                                },
                              }}
                            >
                              {t(item)}
                            </StepLabel>
                          </Step>
                        );
                      })}
                    </Stepper>

                    <div className="w-full mt-5  rounded px-16  overflow-y-scroll">
                      {activeStep == 0 && (
                        <BasicInformation
                          t={t}
                          control={control}
                          errors={errors}
                          setValue={setValue}
                          vendorOptions={vendorOptions}
                          banners={banners}
                          setBanners={setBanners}
                          watch={watch}
                          getVendorData={getVendorData}
                          getAudience={getAudience}
                          croppedImg={croppedImg}
                          setCroppedImg={setCroppedImg}
                          adv_id={vendor_ad_id}
                        />
                      )}

                      {activeStep == 1 && (
                        <AdvertisementFilters
                          t={t}
                          control={control}
                          errors={errors}
                          setValue={setValue}
                          watch={watch}
                          setSelectedGender={setSelectedGender}
                          selectedGender={selectedGender}
                          vendor_ad_id={vendor_ad_id}
                          metaData={metaData}
                          setIsPartnerFilters={setIsPartnerFilters}
                          isPartnerFilters={isPartnerFilters}
                        />
                      )}

                      {activeStep == 2 && (
                        <RepeatAds
                          t={t}
                          control={control}
                          errors={errors}
                          setValue={setValue}
                          watch={watch}
                        />
                      )}

                      {activeStep == 3 && (
                        <AddOns
                          t={t}
                          control={control}
                          errors={errors}
                          setValue={setValue}
                          watch={watch}
                        />
                      )}

                      {activeStep == 4 && (
                        <Preview t={t} watch={watch} setValue={setValue} />
                      )}
                    </div>
                  </div>
                </div>

                <div
                  className="fixed left-[28rem] right-0 p-16 bottom-0  bg-white"
                  style={{ zIndex: 10000 }}
                >
                  <SubmitButtons
                    t={t}
                    activeStep={activeStep}
                    handleBack={handleBack}
                    watch={watch}
                    setShowPaymentModal={setShowPaymentModal}
                    adStatus={adStatus}
                  />
                </div>
              </>
            )
          }
        />
      </form>
    </React.Fragment>
  );
}

export default CreateAdForVendor;
