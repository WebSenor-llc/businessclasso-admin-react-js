import FuseLoading from "@fuse/core/FuseLoading/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import React, { useState } from "react";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import { Button, Step, StepLabel, Stepper } from "@mui/material";
import BasicInformation from "../steps/BasicInformation";
import AdvertisementFilters from "../steps/AdvertisementFilters";
import { Preview } from "@mui/icons-material";
import { useForm } from "@fuse/hooks";

const steps = ["Basic Information", "Advertisement Filters", "Preview"];

function CreateAdForVendorForm() {
  const [loading, setLoading] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [errors, setErrors] = useState(null);
  const { form, setForm } = useForm({
    ad_type: "",
    total_budget: "",
    campaign_name: "",
    campaign_description: "",
    caption: "",
  });

  const handleNext = () => {
    // setActiveStep((prev) => prev + 1);
  };

  return (
    <FusePageCarded
      classes={{
        content: "flex",
        contentCard: "overflow-hidden",
        header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
      }}
      header={<CommonFormHeader title={"Create Ad For Vendor"} />}
      content={
        loading ? (
          <FuseLoading />
        ) : (
          <React.Fragment>
            <div className="p-24">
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
                {activeStep == 0 ? (
                  <BasicInformation form={form} setForm={setForm} />
                ) : null}
                {activeStep == 1 ? <AdvertisementFilters /> : null}
                {activeStep == 1 ? <Preview /> : null}
              </div>

              <div className="mt-5 flex justify-end">
                <Button
                  variant="contained"
                  color="secondary"
                  onClick={handleNext}
                >
                  {activeStep === 3 ? "Finish" : "Next"}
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
