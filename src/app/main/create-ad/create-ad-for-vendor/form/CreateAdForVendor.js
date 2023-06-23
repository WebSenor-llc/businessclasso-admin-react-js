import FuseLoading from "@fuse/core/FuseLoading/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import React, { useEffect, useState } from "react";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import { Button, Step, StepLabel, Stepper } from "@mui/material";
import BasicInformation from "../steps/BasicInformation";
import AdvertisementFilters from "../steps/AdvertisementFilters";
import AddOns from "../steps/AddOns";
import Preview from "../steps/Preview";
import { useForm } from "@fuse/hooks";
import Formsy from "formsy-react";
import apiService from "src/app/services/apiService/apiService";

const steps = ["Basic Information", "Advertisement Filters", "Preview"];

function CreateAdForVendorForm() {
  const [loading, setLoading] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [occupationData, setOccupationData] = useState([]);
  const [incomeGroupData, setIncomeGroupData] = useState([]);
  const [religionData, setReligionData] = useState([]);
  const [interestsData, setInterestsData] = useState([]);
  const [genderData, setGenderData] = useState([]);
  const [errors, setErrors] = useState(null);
  const [media, setMedia] = useState([]);
  const [gender, setGender] = useState([]);
  const [selectedOccupations, setSelectedOccupation] = useState([]);
  const [selectedReligions, setSelectedReligions] = useState([]);
  const [selectedIncomeGroup, setSelectedIncomeGroup] = useState([]);
  const [selectedInterests, setSelectedInterests] = useState([]);
  const { form, setForm } = useForm({
    ad_type: "",
    total_budget: "0",
    campaign_name: "",
    campaign_description: "",
    category: "",
    caption: "",
    viewers: "0",
    start_age: "",
    end_age: "",
    occupation: "",
    religion: "",
    income_group: "",
    interests: "",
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

          setGenderData(temp);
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
    setActiveStep((prev) => prev + 1);
    console.log(form);
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handleUploadAd = () => {
    console.log(form);
  };

  console.log(form);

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
                <Formsy
                  // onValidSubmit={handleSubmit}
                  className="flex flex-col justify-center w-full"
                >
                  {activeStep == 0 ? (
                    <BasicInformation
                      form={form}
                      setForm={setForm}
                      media={media}
                      setMedia={setMedia}
                      errors={errors}
                      setErrors={setErrors}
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
                      genderData={genderData}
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
                    />
                  ) : null}

                  {activeStep == 3 ? <Preview /> : null}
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
                  onClick={handleNext}
                >
                  {activeStep == 2 ? "Upload Ad" : "Next"}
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
