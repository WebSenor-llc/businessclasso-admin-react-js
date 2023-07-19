import FuseLoading from "@fuse/core/FuseLoading/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import React, { useEffect, useRef, useState } from "react";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import { Button, Step, StepLabel, Stepper } from "@mui/material";
import BasicInformation from "../steps/BasicInformation";
import AdvertisementFilters from "../steps/AdvertisementFilters";
import Preview from "../steps/Preview";
import { useForm } from "@fuse/hooks";
import Formsy from "formsy-react";
import apiService from "src/app/services/apiService/apiService";
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice";
import { useNavigate } from "react-router-dom";
import AddOns from "../steps/AddOns";

const steps = [
  "Basic Information",
  "Advertisement Filters",
  "Select Add Ons (Optional)",
  "Preview",
];

function CreateAdForVendorForm() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [occupationData, setOccupationData] = useState([]);
  const [incomeGroupData, setIncomeGroupData] = useState([]);
  const [religionData, setReligionData] = useState([]);
  const [interestsData, setInterestsData] = useState([]);
  const [genderOptions, setGenderOptions] = useState([]);
  const [media, setMedia] = useState([]);
  const videoRef = useRef(null);
  const [gender, setGender] = useState([]);
  const [selectedOccupations, setSelectedOccupation] = useState([]);
  const [selectedReligions, setSelectedReligions] = useState([]);
  const [selectedIncomeGroup, setSelectedIncomeGroup] = useState([]);
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [selectedLocations, setSelectedLocations] = useState([]);
  const [prepaidData, setPrepaidData] = useState({ amount: "0" });
  const [shareRate, setShareRate] = useState(0);
  const [actionOneRate, setActionOneRate] = useState(0);
  const [actionTwoRate, setActionTwoRate] = useState(0);
  const [actionThreeRate, setActionThreeRate] = useState(0);
  const [dataOne, setDataOne] = useState({
    quantity: "",
    amount: 0,
    commission: "",
    link: "",
    action: "",
    platform_name: "",
  });
  const [dataTwo, setDataTwo] = useState({
    quantity: "",
    amount: 0,
    commission: "",
    link: "",
    action: "",
    platform_name: "",
  });
  const [dataThree, setDataThree] = useState({
    quantity: "",
    amount: 0,
    commission: "",
    link: "",
    action: "",
    platform_name: "",
  });
  const [dataFour, setDataFour] = useState({
    quantity: "",
    amount: 0,
    commission: "",
    link: "",
    action: "",
    platform_name: "",
  });
  const [dataFive, setDataFive] = useState({
    quantity: "",
    amount: 0,
    commission: "",
    link: "",
    action: "",
    platform_name: "",
  });
  const { form, setForm } = useForm({
    ad_type: { id: "", name: "" },
    commission: "0",
    campaign_name: "",
    campaign_description: "",
    category: { id: "", name: "" },
    gender: { id: "", name: "" },
    caption: "",
    viewers: "0",
    start_age: "",
    end_age: "",
    occupation: "",
    religion: "",
    income_group: "",
    interests: "",
    total_budget: "0",
    postpaid_budget: "",
    wallet: "0",
    vendor:'',
    store_id:'',
  });

  const getGenderData = () => {
    setLoading(true);
    apiService
      .getMetaCategory("gender")
      .then((res) => {
        if (res?.data?.status === 200) {
          const temp = [{ id: "all", name: "All" }];
          res?.data?.data[0]?.childrens?.map((item) =>
            temp.push({ id: item?.id, name: item?.name })
          );

          setGenderOptions(temp);
        }
      })
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  };

  const getOccupationData = () => {
    setLoading(true);
    apiService
      .getMetaCategory("occupation")
      .then((res) => {
        if (res?.data?.status === 200) {
          setOccupationData(res?.data?.data);
        }
      })
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  };

  const getIncomeGroupData = () => {
    setLoading(true);
    apiService
      .getMetaCategory("income group")
      .then((res) => {
        if (res?.data?.status === 200) {
          setIncomeGroupData(res?.data?.data);
        }
      })
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  };

  const getReligionData = () => {
    setLoading(true);
    apiService
      .getMetaCategory("religion")
      .then((res) => {
        if (res?.data?.status === 200) {
          setReligionData(res?.data?.data);
        }
      })
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  };

  const getInterestData = () => {
    setLoading(true);
    apiService
      .getMetaCategory("Interests")
      .then((res) => {
        if (res?.data?.status === 200) {
          setInterestsData(res?.data?.data);
        }
      })
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    getOccupationData();
    getIncomeGroupData();
    getReligionData();
    getInterestData();
    getGenderData();
  }, []);

  const handleNext = () => {
    const duration = videoRef?.current?.duration;

    if (activeStep == 0) {
      if (!form?.ad_type?.id) {
        store.dispatch(
          showMessage({
            message: "Please select Ad Type",
            variant: "error",
          })
        );
      } else if (!form?.campaign_name) {
        store.dispatch(
          showMessage({
            message: "Please enter Campaign Name",
            variant: "error",
          })
        );
      } else if (!media?.length) {
        store.dispatch(
          showMessage({
            message: "Please upload Banner/Video",
            variant: "error",
          })
        );
      } else if (media?.length > 2) {
        store.dispatch(
          showMessage({
            message: "You can not upload banner more than two",
            variant: "error",
          })
        );
      } else if (form?.ad_type?.id === "Video" && duration < 10) {
        store.dispatch(
          showMessage({
            message: "Video minimum duration should be 10 seconds.",
            variant: "error",
          })
        );
      } else {
        setActiveStep((prev) => prev + 1);
      }
    } else if (activeStep == 1) {
      if (!selectedLocations.length) {
        store.dispatch(
          showMessage({
            message: "Please select Location",
            variant: "error",
          })
        );
      } else if (form?.total_budget < 50) {
        store.dispatch(
          showMessage({
            message: "Budget Amount should be greater than 50.",
            variant: "error",
          })
        );
      } else if (form?.viewers == 0) {
        store.dispatch(
          showMessage({
            message: "You can not procceed when Viewers count is zero",
            variant: "error",
          })
        );
      } else {
        setActiveStep((prev) => prev + 1);
      }
    } else if (activeStep == 2) {
      const postpaidData = [dataTwo, dataThree, dataFour];
      const regex = /^(ftp|http|https):\/\/[^ "]+$/;
      let isFilled = true;
      let isValid = true;

      for (let i = 0; i < postpaidData?.length; i++) {
        if (postpaidData[i]?.quantity && !postpaidData[i]?.link) {
          isFilled = false;
        } else if (
          postpaidData[i]?.quantity &&
          postpaidData[i]?.link &&
          !regex.test(postpaidData[i].link)
        ) {
          isValid = false;
        }
      }

      if (!isFilled) {
        store.dispatch(
          showMessage({ message: "Please enter link", variant: "error" })
        );
      } else if (!isValid) {
        store.dispatch(
          showMessage({
            message: "Please enter valid link",
            variant: "error",
          })
        );
      } else {
        setActiveStep((prev) => prev + 1);
      }
    } else {
      setActiveStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleUploadAd = () => {
    const postpaidData = [dataOne, dataTwo, dataThree, dataFour, dataFive];
    setLoading(true);
    const formData = new FormData();
    formData.append("store_id", form?.store_id?.id);
    for (let i = 0; i < selectedLocations.length; i++) {
      if (selectedLocations[i]?.area) {
        formData.append(
          `advertising_locations[${i}][area]`,
          selectedLocations[i]?.area
        );
      }
      if (selectedLocations[i]?.pincode) {
        formData.append(
          `advertising_locations[${i}][pincode]`,
          selectedLocations[i]?.pincode
        );
      }
      if (selectedLocations[i]?.street_name) {
        formData.append(
          `advertising_locations[${i}][street_name]`,
          selectedLocations[i]?.street_name
        );
      }
      if (selectedLocations[i]?.shop_no) {
        formData.append(
          `advertising_locations[${i}][shop_no]`,
          selectedLocations[i]?.shop_no
        );
      }
      if (selectedLocations[i]?.tehsil) {
        formData.append(
          `advertising_locations[${i}][tehsil]`,
          selectedLocations[i]?.tehsil
        );
      }
      if (selectedLocations[i]?.city) {
        formData.append(
          `advertising_locations[${i}][city]`,
          selectedLocations[i]?.city
        );
      }
      if (selectedLocations[i]?.state) {
        formData.append(
          `advertising_locations[${i}][state]`,
          selectedLocations[i]?.state
        );
      }
      if (selectedLocations[i]?.country) {
        formData.append(
          `advertising_locations[${i}][country]`,
          selectedLocations[i]?.country
        );
      }
    }
  
    formData.append("ad_type", form?.ad_type?.id);
    formData.append("ad_rate", form?.commission);
    if (form?.caption) {
      formData.append("caption", form?.caption);
    }
    formData.append("campaign_name", form?.campaign_name);
    if (form?.campaign_description) {
      formData.append("campaign_description", form?.campaign_description);
    }
    if (form?.category?.id) {
      formData.append("category", form?.category?.id);
    }
    formData.append("total_budget", form?.total_budget);
    formData.append("viewers", form?.viewers);
    if (form?.start_age) {
      formData.append("start_age", form?.start_age);
    }
    if (form?.end_age) {
      formData.append("end_age", form?.end_age);
    }
    selectedOccupations?.map((item, index) => {
      formData.append(`occupation[${index}]`, item);
    });
    selectedReligions?.map((item, index) => {
      formData.append(`religion[${index}]`, item);
    });
    selectedIncomeGroup?.map((item, index) => {
      formData.append(`income_group[${index}]`, item);
    });
    selectedInterests?.map((item, index) => {
      formData.append(`interests[${index}]`, item);
    });
    gender?.map((item, index) => {
      formData.append(`gender[${index}]`, item?.id);
    });
    media?.map((item, index) => {
      formData.append(`ad_file[${index}]`, item);
    });
    postpaidData?.map((item, index) => {
      if (item?.platform_name) {
        formData.append(
          `advertising_platforms[${index}][platform_name]`,
          item?.platform_name
        );
      }
      if (item?.action) {
        formData.append(
          `advertising_platforms[${index}][action]`,
          item?.action
        );
      }
      if (item?.link) {
        formData.append(`advertising_platforms[${index}][link]`, item?.link);
      }
      if (item?.commission) {
        formData.append(
          `advertising_platforms[${index}][commission]`,
          item?.commission
        );
      }
      if (item?.quantity) {
        formData.append(
          `advertising_platforms[${index}][quantity]`,
          item?.quantity
        );
      }
      if (item?.amount) {
        formData.append(
          `advertising_platforms[${index}][amount]`,
          item?.amount
        );
      }
    });
    
    apiService
      .createAdvertisement(formData)
      .then((res) => {
        if (res?.status == 200) {
          store.dispatch(
            showMessage({ message: res?.message, variant: "success" })
          );
          navigate("/apps/paused-ad/list");
        }
      })
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  };

  return (
    <FusePageCarded
      classes={{
        content: "flex",
        contentCard: "overflow-hidden",
        header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
      }}
      header={
        <CommonFormHeader
          hideSaveButton={true}
          title={"Create Ad For Vendor"}
        />
      }
      content={
        loading ? (
          <FuseLoading />
        ) : (
          <React.Fragment>
            <div className="p-24 h-full overflow-y-auto">
              <Stepper activeStep={activeStep}>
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
                              fill: (_theme) => _theme.palette.text.secondary,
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

              <div className="p-10">
                <Formsy className="flex flex-col justify-center w-full">
                  {activeStep == 0 ? (
                    <BasicInformation
                      form={form}
                      setForm={setForm}
                      media={media}
                      setMedia={setMedia}
                      videoRef={videoRef}
                      setPrepaidData={setPrepaidData}
                      prepaidData={prepaidData}
                    />
                  ) : null}

                  {activeStep == 1 ? (
                    <AdvertisementFilters
                      form={form}
                      setForm={setForm}
                      incomeGroupData={incomeGroupData}
                      interestsData={interestsData}
                      religionData={religionData}
                      occupationData={occupationData}
                      genderOptions={genderOptions}
                      gender={gender}
                      setGender={setGender}
                      selectedOccupations={selectedOccupations}
                      setSelectedOccupation={setSelectedOccupation}
                      selectedReligions={selectedReligions}
                      setSelectedReligions={setSelectedReligions}
                      selectedIncomeGroup={selectedIncomeGroup}
                      setSelectedIncomeGroup={setSelectedIncomeGroup}
                      selectedInterests={selectedInterests}
                      setSelectedInterests={setSelectedInterests}
                      selectedLocations={selectedLocations}
                      setSelectedLocations={setSelectedLocations}
                      prepaidData={prepaidData}
                      setPrepaidData={setPrepaidData}
                    />
                  ) : null}

                  {activeStep == 2 ? (
                    <AddOns
                      form={form}
                      setForm={setForm}
                      dataOne={dataOne}
                      setDataOne={setDataOne}
                      dataTwo={dataTwo}
                      setDataTwo={setDataTwo}
                      dataThree={dataThree}
                      setDataThree={setDataThree}
                      dataFour={dataFour}
                      setDataFour={setDataFour}
                      dataFive={dataFive}
                      setDataFive={setDataFive}
                      shareRate={shareRate}
                      setShareRate={setShareRate}
                      actionOneRate={actionOneRate}
                      setActionOneRate={setActionOneRate}
                      actionTwoRate={actionTwoRate}
                      setActionTwoRate={setActionTwoRate}
                      actionThreeRate={actionThreeRate}
                      setActionThreeRate={setActionThreeRate}
                    />
                  ) : null}

                  {activeStep == 3 ? (
                    <Preview
                      media={media}
                      form={form}
                      dataOne={dataOne}
                      dataTwo={dataTwo}
                      dataThree={dataThree}
                      dataFour={dataFour}
                      dataFive={dataFive}
                    />
                  ) : null}
                </Formsy>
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

                <Button
                  variant="contained"
                  color="secondary"
                  onClick={activeStep == 3 ? handleUploadAd : handleNext}
                >
                  {activeStep == 3 ? "Upload Ad" : "Next"}
                </Button>
              </div>
            </div>
          </React.Fragment>
        )
      }
    />
  );
}

export default CreateAdForVendorForm;
