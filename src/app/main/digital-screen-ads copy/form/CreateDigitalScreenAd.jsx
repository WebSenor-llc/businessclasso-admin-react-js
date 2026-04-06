import FusePageCarded from "@fuse/core/FusePageCarded";
import { Button, Step, StepLabel, Stepper } from "@mui/material";
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import AdvertisementDetails from "./steps/AdvertisementDetails";
import ScreenDetails from "./steps/ScreenDetails";
import { useForm, useWatch } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import digitalScreenAdSchema from "./schema";
import PreviewAd from "./steps/PreviewAd";
import dayjs from "dayjs";
import commonUtils from "src/utils/commonUtils";
import apiService from "src/app/services/apiService/apiService";
import { showMessage } from "app/store/fuse/messageSlice";
import store from "app/store/index";
import FuseLoading from "@fuse/core/FuseLoading";
import DigitalAdPaymentModal from "./DigitalAdPaymentModal";

const defaultValues = {
  ad_type: "Banner",
  screen_ads_duration: "daily",
  campaign_name: "",
  captions: "",
  banners: null,
  selected_screens: [],
  selected_locations: [],
  digital_ad_duration: "",
  net_budget: 0,
};

const CreateDigitalScreenAd = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = store.getState();
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [paymentModal, setPaymentModal] = useState(false);
  const [advertisementData, setAdvertisementData] = useState(null);

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues,
    resolver: yupResolver(digitalScreenAdSchema[currentStep]),
  });

  const { selected_screens } = useWatch({ control });

  const isInvalidScreen = useMemo(() => {
    return selected_screens?.some((screen) => !screen?.price_per_day);
  }, [selected_screens]);

  const getDetails = async () => {
    try {
      setLoading(true);
      const res = await apiService.getAdvertisementById(id);
      const data = res?.data;

      if (data) {
        setAdvertisementData(data);

        setValue("banners", {
          id: data?.images?.[0]?.id,
          src: data?.images?.[0]?.image_src,
        });

        setValue("campaign_name", data?.campaign_name);
        setValue("captions", data?.captions ?? "");
        setValue("total_budget", Number(data?.total_budget));
        setValue("net_budget", Number(data?.total_budget));
        setValue("start_date", data?.start_date);
        setValue("end_date", data?.end_date);
        setValue("screen_ads_duration", data?.screen_ads_duration);
        setValue("digital_ad_duration", data?.digital_ad_duration);
        setValue("ad_type", data?.ad_type);

        const digital_screens = data?.advertisement_digital_screens?.map(
          (item) => ({
            primary_key: item?.id,
            id: item?.digital_screen?.id,
            label: `${item?.digital_screen?.seller?.name} - ${item?.digital_screen?.id}`,
            repetition: item?.digital_screen?.repetition ?? 0,
            category: item?.digital_screen?.category?.name ?? null,
            price_per_day: item?.digital_screen?.price_per_day ?? 0,
            price_per_second: item?.digital_screen?.price_per_second ?? 0,
            free_ads_limit: item?.digital_screen?.free_ads_limit ?? 0,
            max_ad_duration: item?.digital_screen?.max_ad_duration ?? 0,
            max_number_of_ads: item?.digital_screen?.max_number_of_ads ?? 0,
          }),
        );
        setValue("selected_screens", digital_screens);

        const formattedAddress = data?.location?.map((item) => ({
          value: item,
          id: item?.id,
          label: commonUtils.getFullAddress(item),
        }));
        setValue("selected_locations", formattedAddress);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      getDetails();
    }
  }, []);

  const handleNext = (actionType) => (data) => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
      window.scrollTo(0, 0);
    } else {
      onSubmit(data, actionType);
    }
  };

  const onSubmit = async (data, actionType) => {
    const payload = new FormData();

    const { startDate, endDate } = commonUtils.getStartAndEndDateFromFrequency(
      data?.screen_ads_duration,
    );

    payload.append("status", actionType === "draft" ? "Draft" : "Publish");

    payload.append("store_id", user?.data?.selected_store?.id);
    payload.append("ad_type", data?.ad_type);
    payload.append("screen_ads_duration", data?.screen_ads_duration);
    payload.append("campaign_name", data?.campaign_name);
    payload.append("net_budget", data?.net_budget);
    payload.append("total_budget", data?.net_budget);
    payload.append("start_date", dayjs(startDate).format("DD-MM-YYYY"));
    payload.append("end_date", dayjs(endDate).format("DD-MM-YYYY"));
    payload.append("advertisement_screen", "DigitalScreen");

    if (data?.banners?.id) {
      payload.append("ad_file[0][id]", data?.banners?.id);
    } else {
      payload.append("ad_file[0][image]", data?.banners?.src);
    }

    if (data?.captions) {
      payload.append("captions", data?.captions);
    }

    if (id) {
      payload.append("_method", "PUT");
    }

    for (let i = 0; i < data?.selected_locations?.length; i++) {
      const location = data?.selected_locations[i];
      if (location?.value?.advertisement_id) continue;

      payload.append(`advertising_locations[${i}][address_id]`, location?.id);

      for (const key in location?.value) {
        const value = location?.value?.[key];
        if (value) {
          payload.append(`advertising_locations[${i}][${key}]`, value);
        }
      }
    }

    data?.selected_screens?.forEach((v, idx) => {
      if (v?.primary_key) {
        payload.append(`digital_screen_id[${idx}]`, v?.primary_key);
      } else {
        payload.append(`digital_screens[${idx}]`, v?.id);
      }
    });

    if (data?.ad_type === "Banner") {
      payload.append("digital_ad_duration", data?.digital_ad_duration);
    }

    try {
      setLoading(true);
      id
        ? await apiService.updateAdvertisement(id, payload)
        : await apiService.createAdvertisement(payload);

      store.dispatch(
        showMessage({
          message: `Advertisement ${id ? "updated" : "created"} successfully`,
          variant: "success",
        }),
      );

      navigate("/apps/digital-advertisement/list");
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <FusePageCarded
      transparentBg
      classes={{
        content: "flex",
        contentCard: "overflow-hidden",
        header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
      }}
      header={
        <CommonListHeader
          navigateBack={() => navigate(-1)}
          title={"Digital Screen Advertisement"}
        />
      }
      content={
        loading ? (
          <FuseLoading />
        ) : (
          <div className="pt-20">
            <Stepper activeStep={currentStep}>
              {steps.map((label, index) => (
                <Step key={index}>
                  <StepLabel
                    StepIconProps={{
                      sx: {
                        "&.Mui-active": {
                          color: "#1976d2",
                        },
                        "&.Mui-completed": {
                          color: "#1976d2",
                        },
                        "& .MuiStepLabel-label.Mui-active": {
                          color: "#1976d2",
                          fontWeight: "bold",
                        },
                      },
                    }}
                  >
                    {label}
                  </StepLabel>
                </Step>
              ))}
            </Stepper>

            <div className="bg-white p-20 rounded-2xl mt-20">
              {currentStep === 0 && (
                <AdvertisementDetails
                  control={control}
                  errors={errors}
                  setValue={setValue}
                />
              )}
              {currentStep === 1 && (
                <ScreenDetails
                  control={control}
                  errors={errors}
                  setValue={setValue}
                />
              )}
              {currentStep === 2 && <PreviewAd control={control} />}
            </div>

            <div className="flex items-center gap-10 justify-between my-20">
              {currentStep > 0 ? (
                <Button
                  size="small"
                  color="secondary"
                  variant="contained"
                  onClick={() => {
                    setCurrentStep(currentStep - 1);
                    window.scrollTo(0, 0);
                  }}
                >
                  Back
                </Button>
              ) : (
                <div />
              )}

              <div className="flex items-center gap-10">
                {currentStep === steps.length - 1 && (
                  <Button
                    disabled={isInvalidScreen}
                    size="small"
                    variant="contained"
                    color="secondary"
                    onClick={handleSubmit(handleNext("draft"))}
                  >
                    Save as Draft
                  </Button>
                )}

                <Button
                  size="small"
                  variant="contained"
                  color="secondary"
                  disabled={isInvalidScreen}
                  onClick={handleSubmit(handleNext("publish"))}
                >
                  {currentStep === steps.length - 1
                    ? advertisementData?.status === "Unpublish"
                      ? "Make Payment"
                      : "Publish"
                    : "Next"}
                </Button>
              </div>
            </div>

            {paymentModal && (
              <DigitalAdPaymentModal
                show={paymentModal}
                setShow={setPaymentModal}
                onClose={() => {
                  navigate("/apps/digital-advertisement/list");
                  setPaymentModal(false);
                }}
                advertisement={advertisementData}
              />
            )}
          </div>
        )
      }
    />
  );
};

export default CreateDigitalScreenAd;

const steps = ["Advertisement Details", "Screen Details", "Preview"];
