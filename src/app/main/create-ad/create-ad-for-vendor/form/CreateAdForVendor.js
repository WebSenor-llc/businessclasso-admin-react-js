import FuseLoading from "@fuse/core/FuseLoading";
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound";
import FusePageCarded from "@fuse/core/FusePageCarded";
import { Button, Step, StepLabel, Stepper } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import { useForm } from "react-hook-form";
import apiService from "src/app/services/apiService/apiService";
import { yupResolver } from "@hookform/resolvers/yup";
import { CreateAdForVendorSchema } from "../schema";
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice";
import PaymentDialog from "../steps/PaymentDialog";
import BasicInformation from "../steps/BasicInformation";
import AdvertisementFilters from "../steps/AdvertisementFilters";
import AddOns from "../steps/AddOns";
import Preview from "../steps/Preview";
import dayjs from "dayjs";

const steps = [
  "Basic Information",
  "Advertisement Filters",
  "Select Add Ons (Optional)",
  "Preview",
];

const defaultValues = {
  isVote: false,
  isEndDate: false,
  vendor_id: { id: "", label: "", wallet_balance: "0" },
  store_id: { id: "", label: "" },
  ad_type: { id: "", label: "" },
  banners: [],
  selected_locations: [],
  occupation: [],
  income_group: [],
  religion: [],
  interest: [],
  viewers: "0",
  commission: 0,
  admin_fee: 0,
  agent_fee: 0,
  customer_commission: 0,
  total_budget: 0,
  view_ad_amount: 0,
  share_ad_amount: 0,
  postpaid_budget: 0,
  view_ad: {
    action: "view",
    rate: 0,
    type: "",
    amount: 0,
    qty: 0,
    link: "",
  },
  share_ad: {
    action: "share",
    rate: 0,
    type: "",
    amount: 0,
    qty: 0,
    link: "",
  },
  action_one: {
    rate: 0,
    type: "",
    qty: 0,
    amount: 0,
    link: "",
  },
  action_two: {
    rate: 0,
    type: "",
    qty: 0,
    amount: 0,
    link: "",
  },
  action_three: {
    rate: 0,
    type: "",
    qty: 0,
    amount: 0,
    link: "",
  },
  support_type: {
    type: "",
  },
};

function CreateAdForVendor() {
  const navigate = useNavigate();
  const { vendor_ad_id } = useParams();
  const [loading, setLoading] = useState(false);
  const [noDataFound, setNoDataFound] = useState(false);
  const [adStatus, setAdStatus] = useState(null);
  const [activeStep, setActiveStep] = useState(0);
  const [vendorOptions, setVendorOptions] = useState([]);
  const [banners, setBanners] = useState([]);
  const [selectedGender, setSelectedGender] = useState([]);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [adData, setAdData] = useState(null);
  const {
    handleSubmit,
    setValue,
    control,
    watch,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    defaultValues,
    // resolver: yupResolver(CreateAdForVendorSchema),
  });

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setValue("active_step", activeStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
    setValue("active_step", activeStep - 1);
  };

  const getVendorData = () => {
    setLoading(true);
    apiService
      .getVendorList()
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
        setValue("store_id", {
          id: res?.data?.store[0]?.id,
          label: res?.data?.store[0]?.business_name,
        });
        setValue("ad_type", {
          id: res?.data?.ad_type,
          label: res?.data?.ad_type,
        });
        setValue("vendor_id", {
          id: res?.data?.vendor[0]?.id,
          label: res?.data?.vendor[0]?.name,
        });
        setValue("campaign_name", res?.data?.campaign_name);
        setValue("campaign_description", res?.data?.campaign_description || "");
        setValue("captions", res?.data?.captions || "");
        const tempBanners = [];
        res?.data?.images?.map((item) => {
          tempBanners.push({
            banner_id: item?.id,
            url: item?.image_src,
            primary_key: item?.id,
          });
        });
        setBanners(tempBanners);
        setValue("banners", tempBanners);
        setValue("total_budget", res?.data?.total_budget);
        const tempLocations = [];
        res?.data?.location?.map((item) => {
          let concatenatedString = "";
          for (const key in item) {
            if (
              key !== "id" &&
              key !== "advertisement_id" &&
              key !== "updated_at" &&
              key !== "created_at" &&
              item[key] !== null
            ) {
              concatenatedString += item[key] + " ";
            }
          }
          tempLocations.push({
            id: item?.id,
            label: concatenatedString,
            values: item,
          });
        });
        setValue("selected_locations", tempLocations);

        const tempGender = [];
        res?.data?.genders?.map((item) => {
          tempGender.push({
            id: item?.gender,
            primary_key: item?.id,
            isSelected: true,
          });
        });
        setSelectedGender(tempGender);

        const tempOccupation = [];
        res?.data?.occupations?.map((item) => {
          tempOccupation.push({
            id: item?.meta_category?.id?.toString(),
            primary_key: item?.id,
          });
        });
        setValue("occupation", tempOccupation);

        const tempIncome = [];
        res?.data?.income_groups?.map((item) => {
          tempIncome.push({
            id: item?.meta_category?.id?.toString(),
            primary_key: item?.id,
          });
        });
        setValue("income_group", tempIncome);

        const tempReligion = [];
        res?.data?.religions?.map((item) => {
          tempReligion.push({
            id: item?.meta_category?.id?.toString(),
            primary_key: item?.id,
          });
        });
        setValue("religion", tempReligion);

        const tempInterest = [];
        res?.data?.interests?.map((item) => {
          tempInterest.push({
            id: item?.meta_category?.id?.toString(),
            primary_key: item?.id,
          });
        });
        setValue("interest", tempInterest);
        setValue("postpaid_budget", res?.data?.postpaid_budget);

        const view_ad = res?.data?.ads_commission?.find(
          (item) => item?.action_type == "view"
        );
        setValue("view_ad.qty", view_ad?.quantity || 0);
        setValue("view_ad.amount", view_ad?.amount || 0);
        setValue("view_ad.primary_key", view_ad?.id || "");

        const share_ad = res?.data?.ads_commission?.find(
          (item) => item?.action_type == "share"
        );
        setValue("share_ad.qty", share_ad?.quantity || 0);
        setValue("share_ad.amount", share_ad?.amount || 0);
        setValue("share_ad.primary_key", share_ad?.id || "");

        const action_one = res?.data?.ads_commission?.find(
          (item) =>
            item?.type == "install_app" ||
            item?.type == "subscribe" ||
            item?.type == "visit_website" ||
            item?.type == "buy_now"
        );
        setValue("action_one.type", action_one?.type);
        setValue("action_one.qty", action_one?.quantity || 0);
        setValue("action_one.amount", action_one?.amount || 0);
        setValue("action_one.link", action_one?.link || "");
        setValue("action_one.primary_key", action_one?.id || "");

        const action_two = res?.data?.ads_commission?.find(
          (item) =>
            item?.type == "follow_twitter" || item?.type == "follow_linkedin"
        );
        setValue("action_two.type", action_two?.type);
        setValue("action_two.qty", action_two?.quantity || 0);
        setValue("action_two.amount", action_two?.amount || 0);
        setValue("action_two.link", action_two?.link || "");
        setValue("action_two.primary_key", action_two?.id || "");

        const action_three = res?.data?.ads_commission?.find(
          (item) => item?.type == "follow_fb" || item?.type == "follow_insta"
        );
        setValue("action_three.type", action_three?.type);
        setValue("action_three.qty", action_three?.quantity || 0);
        setValue("action_three.amount", action_three?.amount || 0);
        setValue("action_three.link", action_three?.link || "");
        setValue("action_three.primary_key", action_three?.id || "");

        const support_type = res?.data?.ads_commission?.find(
          (item) => item?.type == "call" || item?.type == "chat"
        );
        setValue("support_type", {
          type: support_type?.type,
          primary_key: support_type?.id,
        });
      })
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    getVendorData();
    if (vendor_ad_id) {
      getAdvertisementDetails();
    }
  }, []);

  const getAudience = () => {
    const locations = watch("selected_locations");
    const areas = [];
    const cities = [];
    const states = [];
    const countries = [];

    for (let i = 0; i < locations?.length; i++) {
      if (locations[i]?.values?.area) {
        areas.push(`area[${i}]=${locations[i]?.values.area}&`);
      }
      if (locations[i]?.values?.city) {
        cities.push(`city[${i}]=${locations[i]?.values?.city}&`);
      }
      if (locations[i]?.values?.state) {
        states.push(`state[${i}]=${locations[i]?.values.state}&`);
      }
      if (locations[i]?.values?.country) {
        countries.push(`country[${i}]=${locations[i]?.values.country}&`);
      }
    }

    const combineLocationQry = [...areas, ...cities, ...states, ...countries];

    let genderQry = "";
    for (let i = 0; i < selectedGender?.length; i++) {
      if (selectedGender[i]?.id) {
        genderQry += `gender[${i}]=${selectedGender[i]?.id}&`;
      }
    }

    const selectedOccupations = watch("occupation");
    let occupationQry = "";
    selectedOccupations?.map((item, index) => {
      occupationQry += `occupation[${index}]=${item?.id}&`;
    });

    const selectedIncome = watch("income_group");
    let incomeQry = "";
    selectedIncome?.map((item, index) => {
      incomeQry += `income_group[${index}]=${item?.id}&`;
    });

    const selectedReligion = watch("religion");
    let religionQry = "";
    selectedReligion?.map((item, index) => {
      religionQry += `religion[${index}]=${item?.id}&`;
    });

    const selectedInterest = watch("interest");
    let interestQry = "";
    selectedInterest?.map((item, index) => {
      interestQry += `interests[${index}]=${item?.id}&`;
    });

    const query =
      combineLocationQry?.join("") +
      genderQry +
      occupationQry +
      incomeQry +
      religionQry +
      interestQry;

    apiService
      .audienceFilter(query)
      .then((res) => {
        if (res?.data?.status === 200) {
          if (res?.data?.data === 0) {
            store.dispatch(
              showMessage({
                message: "Audience not found with these filters.",
                variant: "warning",
              })
            );
          }
          setValue("viewers", res?.data?.data);
          const total_budget =
            parseFloat(watch("commission")) * res?.data?.data;
          setValue("total_budget", total_budget);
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
      watch("interest")
    ) {
      getAudience();
    }
  }, [
    watch("selected_locations"),
    selectedGender,
    watch("occupation"),
    watch("income_group"),
    watch("religion"),
    watch("interest"),
  ]);

  const onSubmit = (data, event) => {
    if (activeStep != 3) {
      handleNext();
    } else {
      setLoading(true);
      const other_platforms = [
        data?.action_one,
        data?.action_two,
        data?.action_three,
        data?.share_ad,
        data?.view_ad,
      ];

      const _form = new FormData();
      if (event.nativeEvent.submitter.name == "draft") {
        _form.append("status", "Draft");
      }
      _form.append("store_id", data?.store_id?.id);
      _form.append("campaign_name", data?.campaign_name);
      _form.append("campaign_description", data?.campaign_description);
      _form.append("captions", data?.captions);
      _form.append("ad_type", data?.ad_type?.id);
      _form.append("total_budget", data?.total_budget);
      _form.append("postpaid_budget", data?.postpaid_budget);

      if (data?.min_age && data?.max_age) {
        _form.append("start_age", data?.min_age);
        _form.append("end_age", data?.max_age);
      }

      if (data?.vendor_id?.id) {
        _form.append("vendor_id", data?.vendor_id?.id);
      }

      selectedGender?.map((item, index) => {
        if (item?.id && !item?.primary_key) {
          _form.append(`gender[${index}]`, item?.id);
        }
      });
      data?.occupations?.map((item, index) => {
        if (item && !item?.primary_key) {
          _form.append(`occupation[${index}]`, item?.id);
        }
      });
      data?.religion?.map((item, index) => {
        if (item && !item?.primary_key) {
          _form.append(`religion[${index}]`, item?.id);
        }
      });
      data?.income_group?.map((item, index) => {
        if (item && !item?.primary_key) {
          _form.append(`income_group[${index}]`, item?.id);
        }
      });
      data?.interest?.map((item, index) => {
        if (item && !item?.primary_key) {
          _form.append(`interests[${index}]`, item?.id);
        }
      });

      other_platforms?.map((item, index) => {
        if (item?.qty > 0) {
          _form.append(
            `advertising_platforms[${index}][action]`,
            item?.action ? item?.action : "follow"
          );
          _form.append(
            `advertising_platforms[${index}][platform_name]`,
            item?.type
          );
          _form.append(`advertising_platforms[${index}][link]`, item?.link);
          _form.append(`advertising_platforms[${index}][quantity]`, item?.qty);
          _form.append(`advertising_platforms[${index}][amount]`, item?.amount);
          _form.append(`advertising_platforms[${index}][ads_type]`, "Postpaid");
          if (item?.primary_key) {
            _form.append(
              `advertising_platforms[${index}][advertising_platforms_id]`,
              item?.primary_key
            );
          }
        }
      });

      if (data?.support_type?.type) {
        _form.append(
          `advertising_platforms[${other_platforms?.length}][action]`,
          data?.support_type?.type
        );
        _form.append(
          `advertising_platforms[${other_platforms?.length}][platform_name]`,
          data?.support_type?.type
        );
        _form.append(
          `advertising_platforms[${other_platforms?.length}][link]`,
          ""
        );
        _form.append(
          `advertising_platforms[${other_platforms?.length}][quantity]`,
          0
        );
        _form.append(
          `advertising_platforms[${other_platforms?.length}][amount]`,
          0
        );
        _form.append(
          `advertising_platforms[${other_platforms?.length}][ads_type]`,
          "Postpaid"
        );
        if (data?.support_type?.primary_key) {
          _form.append(
            `advertising_platforms[${other_platforms?.length}][advertising_platforms_id]`,
            data?.support_type?.primary_key
          );
        }
      }
      if (data?.isVote) {
        _form.append(
          `advertising_platforms[${
            data?.support_type?.type
              ? other_platforms?.length + 1
              : other_platforms?.length
          }][action]`,
          "vote"
        );
        _form.append(
          `advertising_platforms[${
            data?.support_type?.type
              ? other_platforms?.length + 1
              : other_platforms?.length
          }][platform_name]`,
          "vote"
        );
        _form.append(
          `advertising_platforms[${
            data?.support_type?.type
              ? other_platforms?.length + 1
              : other_platforms?.length
          }][link]`,
          ""
        );
        _form.append(
          `advertising_platforms[${
            data?.support_type?.type
              ? other_platforms?.length + 1
              : other_platforms?.length
          }][quantity]`,
          0
        );
        _form.append(
          `advertising_platforms[${
            data?.support_type?.type
              ? other_platforms?.length + 1
              : other_platforms?.length
          }][amount]`,
          0
        );
        _form.append(
          `advertising_platforms[${
            data?.support_type?.type
              ? other_platforms?.length + 1
              : other_platforms?.length
          }][ads_type]`,
          "Prepaid"
        );
      }

      _form.append(`start_date`, dayjs(data?.start_date).format("YYYY-MM-DD"));
      if (data?.isEndDate) {
        _form.append(`end_date`, dayjs(data?.end_date).format("YYYY-MM-DD"));
      }

      data?.banners?.map((item, index) => {
        if (!item?.banner_id) {
          _form.append(`ad_file[${index}]`, item);
        }
      });

      for (let i = 0; i < data?.selected_locations?.length; i++) {
        if (!data?.selected_locations[i]?.values?.advertisement_id) {
          if (data?.selected_locations[i]?.values?.area) {
            _form.append(
              `advertising_locations[${i}][area]`,
              data?.selected_locations[i]?.values?.area
            );
          }
          if (data?.selected_locations[i]?.values?.pincode) {
            _form.append(
              `advertising_locations[${i}][pincode]`,
              data?.selected_locations[i]?.values?.pincode
            );
          }
          if (data?.selected_locations[i]?.values?.street_name) {
            _form.append(
              `advertising_locations[${i}][street_name]`,
              data?.selected_locations[i]?.values?.street_name
            );
          }
          if (data?.selected_locations[i]?.values?.shop_no) {
            _form.append(
              `advertising_locations[${i}][shop_no]`,
              data?.selected_locations[i]?.values?.shop_no
            );
          }
          if (data?.selected_locations[i]?.values?.tehsil) {
            _form.append(
              `advertising_locations[${i}][tehsil]`,
              data?.selected_locations[i]?.values?.tehsil
            );
          }
          if (data?.selected_locations[i]?.values?.city) {
            _form.append(
              `advertising_locations[${i}][city]`,
              data?.selected_locations[i]?.values?.city
            );
          }
          if (data?.selected_locations[i]?.values?.state) {
            _form.append(
              `advertising_locations[${i}][state]`,
              data?.selected_locations[i]?.values?.state
            );
          }
          if (data?.selected_locations[i]?.values?.country) {
            _form.append(
              `advertising_locations[${i}][country]`,
              data?.selected_locations[i]?.values?.country
            );
          }
        }
      }

      if (!vendor_ad_id) {
        apiService
          .createAdvertisement(_form)
          .then((res) => {
            if (res?.code == 200) {
              store.dispatch(
                showMessage({ message: res?.message, variant: "success" })
              );
              setAdStatus(res?.data?.status);
              if (event.nativeEvent.submitter.name == "draft") {
                navigate("/apps/draft-ads/list");
              }
            }
          })
          .catch((error) => console.log(error))
          .finally(() => setLoading(false));
      } else {
        _form.append("_method", "PUT");
        apiService
          .updateAdvertisement(vendor_ad_id, _form)
          .then((res) => {
            if (res?.code == 200) {
              store.dispatch(
                showMessage({ message: res?.message, variant: "success" })
              );
              setAdStatus(res?.data?.status);
              if (event.nativeEvent.submitter.name == "draft") {
                navigate("/apps/draft-ads/list");
              }
            }
          })
          .catch((error) => console.log(error))
          .finally(() => setLoading(false));
      }
    }
  };

  return noDataFound ? (
    <FuseNoDataFound />
  ) : (
    <React.Fragment>
      <PaymentDialog
        data={adData}
        show={showPaymentModal}
        setShow={setShowPaymentModal}
      />

      <form onSubmit={handleSubmit(onSubmit)}>
        <FusePageCarded
          header={
            <CommonFormHeader hideSaveButton={true} title={"Advertisement"} />
          }
          content={
            loading ? (
              <FuseLoading />
            ) : (
              <div className="p-16 sm:p-24 min-h-[80vh]">
                <div className="p-24 h-full overflow-y-auto">
                  <Stepper
                    activeStep={activeStep}
                    style={{ marginBottom: "20px" }}
                  >
                    {steps.map((item, index) => {
                      return (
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
                            {item}
                          </StepLabel>
                        </Step>
                      );
                    })}
                  </Stepper>

                  <div className="max-w-3xl mt-5">
                    {activeStep == 0 && (
                      <BasicInformation
                        control={control}
                        errors={errors}
                        setValue={setValue}
                        vendorOptions={vendorOptions}
                        banners={banners}
                        setBanners={setBanners}
                        watch={watch}
                      />
                    )}

                    {activeStep == 1 && (
                      <AdvertisementFilters
                        control={control}
                        errors={errors}
                        setValue={setValue}
                        watch={watch}
                        setSelectedGender={setSelectedGender}
                        selectedGender={selectedGender}
                      />
                    )}

                    {activeStep == 2 && (
                      <AddOns
                        control={control}
                        errors={errors}
                        setValue={setValue}
                        watch={watch}
                      />
                    )}

                    {activeStep == 3 && <Preview watch={watch} />}
                  </div>

                  <div className="mt-5 flex gap-10 justify-end">
                    {activeStep !== 0 ? (
                      <Button
                        variant="contained"
                        color="secondary"
                        onClick={handleBack}
                      >
                        Back
                      </Button>
                    ) : null}
                    {activeStep !== 3 ? (
                      <Button
                        variant="contained"
                        color="secondary"
                        type="submit"
                      >
                        Next
                      </Button>
                    ) : null}

                    {adStatus == "Unpublish" ? (
                      activeStep == 3 ? (
                        <Button
                          variant="contained"
                          color="secondary"
                          onClick={() => setShowPaymentModal(true)}
                        >
                          Make Payment
                        </Button>
                      ) : null
                    ) : (
                      <>
                        {activeStep == 3 ? (
                          <Button
                            variant="contained"
                            color="secondary"
                            type="submit"
                            name="draft"
                          >
                            Save as Draft
                          </Button>
                        ) : null}

                        {activeStep == 3 ? (
                          <Button
                            variant="contained"
                            color="secondary"
                            type="submit"
                            name="upload"
                          >
                            Upload Ad
                          </Button>
                        ) : null}
                      </>
                    )}
                  </div>
                </div>
              </div>
            )
          }
        />
      </form>
    </React.Fragment>
  );
}

export default CreateAdForVendor;
