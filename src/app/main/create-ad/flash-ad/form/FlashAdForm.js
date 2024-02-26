import FuseLoading from "@fuse/core/FuseLoading";
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound";
import FusePageCarded from "@fuse/core/FusePageCarded";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Card, CardContent, Step, StepLabel, Stepper } from "@mui/material";
import { showMessage } from "app/store/fuse/messageSlice";
import store from "app/store/index";
import dayjs from "dayjs";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader";
import apiService from "src/app/services/apiService/apiService";
import { CreateFlashAdSchema } from "../schema";
import BasicInformation from "../steps/BasicInformation";
import PollQuestions from "../steps/PollQuestions";
import Preview from "../steps/Preview";
import { useTranslation } from "react-i18next";

const steps = [
    "BASICINFORMATION",
    "PREVIEW",
];

const defaultValues = {
    isVote: false,
    ad_type: { id: "", label: "" },
    banners: [],
    start_date: '',
    end_date: "",
    selected_locations: [],
    answers: [{ option: '' }, { option: '' }]
}

function FlashAdForm() {
    const { t } = useTranslation("create-adv")
    const navigate = useNavigate()
    const { user } = store.getState()
    const { flash_ad_id } = useParams()
    const [loading, setLoading] = useState(false)
    const [noDataFound, setNoDataFound] = useState(false)
    const [adStatus, setAdStatus] = useState(null);
    const [activeStep, setActiveStep] = useState(0);
    const [banners, setBanners] = useState([]);
    const [croppedImg, setCroppedImg] = useState([]);
    const {
        handleSubmit,
        setValue,
        control,
        watch,
        formState: { errors, isDirty },
    } = useForm({
        mode: "onChange",
        defaultValues: defaultValues,
        resolver: yupResolver(CreateFlashAdSchema),
    });

    const handleNext = () => {
        setActiveStep((prevActiveStep) => prevActiveStep + 1);
        setValue("active_step", activeStep + 1);
    };

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
        setValue("active_step", activeStep - 1);
    };

    const getAdvertisementDetails = () => {
        setLoading(true)
        apiService.getAdvertisementById(flash_ad_id).then(res => {
            if (res?.status == 200) {
                if (!res?.data) {
                    setNoDataFound(true)
                }
                setValue("ad_type", { id: res?.data?.ad_type, label: res?.data?.ad_type })
                setValue("campaign_name", res?.data?.campaign_name)
                setValue("captions", res?.data?.captions || '')
                setValue("campaign_description", res?.data?.campaign_description || "")
                if (res?.data?.start_date) {
                    setValue("start_date", dayjs(res?.data?.start_date))
                }
                if (res?.data?.end_date) {
                    setValue("end_date", dayjs(res?.data?.end_date))
                }
                const tempLocations = []
                res?.data?.location?.map(item => {
                    let concatenatedString = ''
                    for (const key in item) {
                        if (
                            key !== "id" &&
                            key !== "advertisement_id" &&
                            key !== "updated_at" &&
                            key !== "created_at" &&
                            key != "filter_by" &&
                            item[key] !== null
                        ) {
                            concatenatedString += item[key] + " ";
                        }
                    }
                    tempLocations.push({ id: item?.id, label: concatenatedString, values: item })
                    const vote_data = res?.data?.ads_commission?.find(item => item?.action_type == 'vote')
                    if (vote_data?.action_type) {
                        setValue("isVote", true)
                        setValue("isVote_primary_key", vote_data?.id);
                        setValue("question", vote_data?.polling_title)
                        const parsed_poll_opt = JSON.parse(vote_data?.polling_options)
                        setValue("answers", parsed_poll_opt)
                    }
                })
                setValue("selected_locations", tempLocations)
                const tempBanners = []
                res?.data?.images?.map(item => {
                    tempBanners.push({
                        banner_id: item?.id,
                        url: item?.image_src,
                        primary_key: item?.id,
                    });
                })
                setBanners(tempBanners);
                setCroppedImg(tempBanners)
                setValue("banners", tempBanners)
                setValue('ads_img_details', res?.data?.ads_style);
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    useEffect(() => {
        if (flash_ad_id) {
            getAdvertisementDetails()
        }
    }, [])

    const onSubmit = (data, event) => {
        if (activeStep != 1) {
            handleNext();
        } else {
            setLoading(true)
            const other_platforms = []
            if (data?.isVote) {
                const obj = {
                    action: "vote",
                    platform_name: "vote",
                    link: "",
                    quantity: 0,
                    amount: 0,
                    ads_type: "Postpaid",
                    commission_percentage: 0,
                    primary_key: data?.isVote_primary_key,
                    polling_title: data?.question,
                    polling_options: data?.answers
                };
                other_platforms.push(obj);
            }

            const _form = new FormData();
            _form.append("ad_type", data?.ad_type?.id)
            _form.append("campaign_name", data?.campaign_name);
            _form.append("campaign_description", data?.campaign_description || "");
            _form.append("captions", data?.captions);
            _form.append('advertisement_type', "Flash")
            _form.append("total_budget", 0)
            _form.append("store_id", user?.data?.selected_store?.id)

            if (event.nativeEvent.submitter.name == "draft") {
                _form.append("status", "Draft");
            } else {
                _form.append("status", "Publish");
            }
            if (data?.start_date) {
                _form.append('start_date', dayjs(data?.start_date).format("YYYY-MM-DD"))
            }
            if (data?.end_date) {
                _form.append('end_date', dayjs(data?.end_date).format("YYYY-MM-DD"))
            }
            data?.banners?.map((item, index) => {
                if (item?.primary_key) {
                    _form.append(`ad_file[${index}][id]`, item?.primary_key);
                } else {
                    _form.append(`ad_file[${index}][image]`, item?.url);
                }
            });
            // data?.ads_img_details?.map((item, index)=>{
            //     _form.append(`ads_style[${index}]`, JSON.stringify(item));
            // })
            _form.append(`ads_style`, JSON.stringify(data?.ads_img_details));
            other_platforms?.map((item, index) => {
                _form.append(
                    `advertising_platforms[${index}][action]`,
                    item?.action ? item?.action : item?.ads_type
                );
                _form.append(
                    `advertising_platforms[${index}][platform_name]`,
                    item?.action
                );
                _form.append(`advertising_platforms[${index}][link]`, item?.link || "");
                _form.append(
                    `advertising_platforms[${index}][quantity]`,
                    item?.qty || 0
                );
                _form.append(
                    `advertising_platforms[${index}][amount]`,
                    item?.amount || 0
                );
                _form.append(
                    `advertising_platforms[${index}][ads_type]`,
                    item?.ads_type || ""
                );
                _form.append(
                    `advertising_platforms[${index}][commission_percentage]`,
                    item?.commission_percentage || 0
                );
                if (item?.polling_title) {
                    _form.append(
                        `advertising_platforms[${index}][polling_title]`,
                        item?.polling_title
                    );
                }
                const json_polling_options = JSON.stringify(item?.polling_options)
                if (item?.polling_options) {
                    _form.append(
                        `advertising_platforms[${index}][polling_options]`,
                        json_polling_options
                    );
                }
                if (item?.primary_key) {
                    _form.append(
                        `advertising_platforms[${index}][advertising_platforms_id]`,
                        item?.primary_key
                    );
                }
            });

            for (let i = 0; i < data?.selected_locations?.length; i++) {
                _form.append(`advertising_locations[${i}][address_id]`, data?.selected_locations[i]?.id)
                if (flash_ad_id) {
                    _form.append(`advertising_locations[${i}][advertising_locations_id]`, data?.selected_locations[i]?.id)
                }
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
            if (!flash_ad_id) {
                apiService
                    .createAdvertisement(_form)
                    .then((res) => {
                        if (res?.code == 200) {
                            store.dispatch(
                                showMessage({ message: res?.message, variant: "success" })
                            );
                            setAdStatus(res?.data?.status);
                            navigate("/apps/advertisement/flash/list");
                        }
                    }).catch((error) => console.log(error)).finally(() => setLoading(false));
            } else {
                _form.append("_method", "PUT");
                apiService
                    .updateAdvertisement(flash_ad_id, _form)
                    .then((res) => {
                        if (res?.code == 200) {
                            store.dispatch(
                                showMessage({ message: res?.message, variant: "success" })
                            );
                            setAdStatus(res?.data?.status);
                            navigate("/apps/advertisement/flash/list");
                        }
                    }).catch((error) => console.log(error)).finally(() => setLoading(false));
            }
        }
    }

    return noDataFound ? <FuseNoDataFound title="Data" /> : (
        <React.Fragment>
            <form onSubmit={handleSubmit(onSubmit)}>
                <FusePageCarded
                    header={
                        <CommonFormHeader hideSaveButton={true} title={"Flash Ad"} navigateBack={() => { navigate(-1) }} />
                    }
                    content={
                        loading ? (
                            <FuseLoading />
                        ) : (
                            <div className="p-16 sm:p-24">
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
                                                    {t(item)}
                                                </StepLabel>
                                            </Step>
                                        );
                                    })}
                                </Stepper>

                                <div className=" w-full mt-5">
                                    {activeStep == 0 && (
                                        <BasicInformation
                                            t={t}
                                            control={control}
                                            errors={errors}
                                            setValue={setValue}
                                            banners={banners}
                                            setBanners={setBanners}
                                            watch={watch}
                                            croppedImg={croppedImg}
                                            setCroppedImg={setCroppedImg}
                                        />
                                    )}

                                    {watch("isVote") && activeStep == 0 && (
                                        <Card className="py-16 my-10">
                                            <CardContent>
                                                <PollQuestions
                                                    t={t}
                                                    control={control}
                                                    errors={errors}
                                                />
                                            </CardContent>
                                        </Card>
                                    )}
                                    {activeStep == 1 && <Preview t={t} watch={watch} />}
                                </div>
                                <div className="fixed left-[28rem] right-0 p-16 bottom-0  bg-white " style={{ zIndex: 10000 }}>

                                    <div className="mt-5 flex gap-10 justify-end">
                                        {activeStep !== 0 ? (
                                            <Button
                                                variant="contained"
                                                color="secondary"
                                                onClick={handleBack}
                                            >
                                                {t("BACK")}
                                            </Button>
                                        ) : null}
                                        {activeStep !== 1 ? (
                                            <Button
                                                variant="contained"
                                                color="secondary"
                                                type="submit"
                                            >
                                                {t("NEXT")}
                                            </Button>
                                        ) : null}

                                        {activeStep == 1 ? (
                                            <Button
                                                variant="contained"
                                                color="secondary"
                                                type="submit"
                                                name="draft"
                                            >
                                                {t("SAVEASDRAFT")}
                                            </Button>
                                        ) : null}

                                        {activeStep == 1 ? (
                                            <Button
                                                variant="contained"
                                                color="secondary"
                                                type="submit"
                                                name="upload"
                                            >
                                                {t("UPLOADAD")}
                                            </Button>
                                        ) : null}
                                    </div>
                                </div>
                            </div>
                        )
                    }
                />
            </form>
        </React.Fragment >
    )
}

export default FlashAdForm