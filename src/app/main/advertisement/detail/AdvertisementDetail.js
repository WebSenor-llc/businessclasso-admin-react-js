import { Card, CardHeader, CardContent, Typography } from "@mui/material"
import React, { useEffect, useState } from "react"
import apiService from "src/app/services/apiService/apiService"
import { useParams } from "react-router-dom"
import FuseLoading from "@fuse/core/FuseLoading"
import dayjs from "dayjs"
import store from "app/store/index"
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import formattedTitle from "src/utils/formattedTitle"
import AccessAlarmIcon from '@mui/icons-material/AccessAlarm';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import { useTranslation } from "react-i18next"
import Carousel from "react-material-ui-carousel";

function AdvertisementDetail() {
    const { t } = useTranslation("create-adv")
    const { id } = useParams()
    const { user } = store.getState()
    const [adData, setAdData] = useState(null)
    const [loading, setloading] = useState(false)
    const [amount, setAmount] = useState(0)

    function getAdvertisementData() {
        setloading(true)
        apiService.getAdvertisementById(id).then(res => {
            if (res?.status == 200) {
                setAdData(res?.data)
                const amountWithTax = Number(res?.data?.gst_amount) + Number(res?.data?.total_budget)
                setAmount(amountWithTax)
            }
        }).catch(error => console.log(error)).finally(() => setloading(false))
    }

    useEffect(() => {
        getAdvertisementData()
    }, [])

    return loading ?
        <FuseLoading /> : (
            <Card>
                <CardHeader
                    title={
                        <Typography className="text-[24px] font-semibold">
                            {t("MOREINFORMATION")}
                        </Typography>
                    }
                />
                <CardContent>
                    <div className="lg:flex block gap-20">
                        <div className="w-full lg:max-w-[50%] flex gap-10">
                            {adData?.ad_type == "Banner" && (
                                <img
                                    src={adData?.images?.[0]?.image_src}
                                    className="w-full h-[350px] rounded-md object-fill"
                                />
                            )}

                            {adData?.ad_type == "Banners" && (
                                <div className="w-full">
                                    <Carousel
                                        autoPlay
                                        duration={900}
                                        cycleNavigation
                                        indicators={true}
                                        navButtonsAlwaysVisible={true}
                                    >
                                        {adData?.images?.map((banner, index) => {
                                            return (
                                                <img
                                                    key={index}
                                                    src={banner?.image_src}
                                                    className="w-full h-[350px] rounded-md object-fill"
                                                />
                                            )
                                        })}
                                    </Carousel>
                                </div>
                            )}

                            {adData?.ad_type == "Video" && (
                                <video
                                    controls
                                    src={adData?.images?.[0]?.image_src}
                                    className="w-full h-[350px] rounded-md object-cover"
                                />
                            )}
                        </div>
                        <div className="md:w-[50%] text-[darkslategray] w-full mt-10 lg:mt-0">
                            <div className="flex items-center gap-10">
                                <Typography className="font-medium md:text-[20px]">
                                    {t("CAMPAIGNNAME")} :
                                </Typography>
                                <Typography className="font-semibold md:text-[20px]">
                                    {adData?.campaign_name}
                                </Typography>
                            </div>
                            <div className="flex items-center gap-10 mt-10">
                                <Typography className="font-medium md:text-[16px]">
                                    {t("ADVERTISEMENTTYPE")} :
                                </Typography>
                                <Typography className="font-semibold md:text-[16px]">
                                    {adData?.ad_type}
                                </Typography>
                            </div>
                            <div className="flex items-center gap-10 mt-10">
                                <Typography className="font-medium md:text-[16px]">
                                    {t("NUMBEROFVIEWS")} :
                                </Typography>
                                <Typography className="font-semibold md:text-[16px]">
                                    {adData?.total_viewers}
                                </Typography>
                            </div>
                            <div className="flex items-center gap-10 mt-10">
                                <Typography className="font-medium md:text-[16px]">
                                    {t("TOTALVISITORS")} :
                                </Typography>
                                <Typography className="font-semibold md:text-[16px]">
                                    {adData?.ads_total_view}
                                </Typography>
                            </div>
                            <div className="flex items-center gap-10 mt-10">
                                <Typography className="font-medium md:text-[16px]">
                                    {t("TOTALBUDGET")} :
                                </Typography>
                                <Typography className="font-semibold md:text-[16px]">
                                    {user?.data?.selected_store?.currency_data?.symbol} {amount?.toFixed(2)}
                                </Typography>
                            </div>
                            <div className="flex items-center gap-10 mt-10">
                                <Typography className="font-medium md:text-[16px]">
                                    {t("POSTPAIDBUDGET")} :
                                </Typography>
                                <Typography className="font-semibold md:text-[16px]">
                                    {user?.data?.selected_store?.currency_data?.symbol} {adData?.postpaid_budget ? (parseFloat(adData?.postpaid_budget)).toFixed(2) : 0}
                                </Typography>
                            </div>
                            <div className="flex items-center gap-10 mt-10">
                                <Typography className="font-medium md:text-[16px]">
                                    <CalendarMonthOutlinedIcon className="text-gray-600" /> {t("CREATEDON")} :
                                </Typography>
                                <Typography className="font-semibold md:text-[16px]">
                                    {dayjs(adData?.created_at).format("DD-MM-YYYY HH:mm A")}
                                </Typography>
                            </div>
                            {adData?.captions && (
                                <div className="grid gap-10 mt-10">
                                    <Typography className="font-medium md:text-[16px]">
                                        {t("CAPTION")} :
                                    </Typography>
                                    <Typography className="font-semibold text-lg">
                                        {adData?.captions}
                                    </Typography>
                                </div>
                            )}
                            {adData?.campaign_description && (
                                <div className="grid gap-10 mt-10">
                                    <Typography className="font-medium md:text-[16px]">
                                        {t("DESCRIPTION")} :
                                    </Typography>
                                    <Typography className="font-semibold text-lg">
                                        {adData?.campaign_description}
                                    </Typography>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="mt-20 md:w-[60%] w-full">
                        <div className="text-18 font-600">
                            <FilterAltIcon className="text-gray-400" /> {t("SELECTEDFILTERS")}
                        </div>
                        {adData?.location?.length > 0 && (
                            <div className="mt-10">
                                <Typography className="md:text-18 font-medium">
                                    <LocationOnOutlinedIcon className="text-gray-600" /> {t("LOCATIONS")}
                                </Typography>
                                <div className="mt-10 flex items-center gap-20 flex-wrap h-full max-h-[200px] overflow-auto">
                                    {adData?.location?.map((location, index) => {
                                        let concatedString = ''
                                        for (const key in location) {
                                            if (key != "id" && key != "advertisement_id" && key != "updated_at" && key != "created_at" && location?.[key] != null && key != "filter_by") {
                                                concatedString += location?.[key] + " "
                                            }
                                        }
                                        return (
                                            <Typography key={index}> {index + 1}. {concatedString} </Typography>
                                        )
                                    })}
                                </div>
                            </div>
                        )}

                        {adData?.genders?.length > 0 && (
                            <div className="mt-10">
                                <Typography className="md:text-18 font-medium">{t("GENDER")}</Typography>
                                <div className="mt-10 flex items-center gap-20 flex-wrap h-full max-h-[200px] overflow-auto">
                                    {adData?.genders?.map((gender, index) => {
                                        return (
                                            <Typography key={index}> {index + 1}. {gender?.meta_category?.name} </Typography>
                                        )
                                    })}
                                </div>
                            </div>
                        )}

                        {adData?.interests?.length > 0 && (
                            <div className="mt-10">
                                <Typography className="md:text-18 font-medium">{t("INTERESTS")}</Typography>
                                <div className="mt-10 flex items-center gap-20 flex-wrap h-full max-h-[200px] overflow-auto">
                                    {adData?.interests?.map((interest, index) => {
                                        return (
                                            <Typography key={index}> {index + 1}. {interest?.meta_category?.name} </Typography>
                                        )
                                    })}
                                </div>
                            </div>
                        )}

                        {adData?.business_category?.length > 0 && (
                            <div className="mt-10">
                                <Typography className="md:text-18 font-medium">{t("BUSINESSCATEGORY")}</Typography>
                                <div className="mt-10 flex items-center gap-20 flex-wrap h-full max-h-[200px] overflow-auto">
                                    {adData?.business_category?.map((item, index) => {
                                        return (
                                            <Typography key={index}> {index + 1}. {item?.meta_category?.name} </Typography>
                                        )
                                    })}
                                </div>
                            </div>
                        )}

                        {adData?.business_nature?.length > 0 && (
                            <div className="mt-10">
                                <Typography className="md:text-18 font-medium">{t("BUSINESSNATURE")}</Typography>
                                <div className="mt-10 flex items-center gap-20 flex-wrap h-full max-h-[200px] overflow-auto">
                                    {adData?.business_nature?.map((item, index) => {
                                        return (
                                            <Typography key={index}> {index + 1}. {item?.meta_category?.name} </Typography>
                                        )
                                    })}
                                </div>
                            </div>
                        )}

                        {adData?.business_work_category?.length > 0 && (
                            <div className="mt-10">
                                <Typography className="md:text-18 font-medium">{t("BUSINESSWORKCATEGORY")}</Typography>
                                <div className="mt-10 flex items-center gap-20 flex-wrap h-full max-h-[200px] overflow-auto">
                                    {adData?.business_work_category?.map((item, index) => {
                                        return (
                                            <Typography key={index}> {index + 1}. {item?.meta_category?.name} </Typography>
                                        )
                                    })}
                                </div>
                            </div>
                        )}

                        {adData?.occupations?.length > 0 && (
                            <div className="mt-10">
                                <Typography className="md:text-18 font-medium">{t("OCCUPATION")}</Typography>
                                <div className="mt-10 flex items-center gap-20 flex-wrap h-full max-h-[200px] overflow-auto">
                                    {adData?.occupations?.map((item, index) => {
                                        return (
                                            <Typography key={index}> {index + 1}. {item?.meta_category?.name} </Typography>
                                        )
                                    })}
                                </div>
                            </div>
                        )}

                        {adData?.religions?.length > 0 && (
                            <div className="mt-10">
                                <Typography className="md:text-18 font-medium">{t("RELIGION")}</Typography>
                                <div className="mt-10 flex items-center gap-20 flex-wrap h-full max-h-[200px] overflow-auto">
                                    {adData?.religions?.map((item, index) => {
                                        return (
                                            <Typography key={index}> {index + 1}. {item?.meta_category?.name} </Typography>
                                        )
                                    })}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="mt-20 md:w-[60%] w-full">
                        {adData?.multi_view_time && (
                            <React.Fragment>
                                <Typography className="font-semibold mt-10">{t("Multiple View Time")}</Typography>
                                <div className="mt-10 flex gap-10">
                                    <Typography className="font-medium">
                                        <CalendarMonthOutlinedIcon className="text-gray-600" /> {t("STARTDATE")}: {dayjs(adData?.start_date).format("DD-MM-YYYY")}
                                    </Typography>
                                    <Typography className="font-medium">
                                        <AccessAlarmIcon className="text-gray-600" /> {t("TIME")}: {(adData?.multi_view_time)}
                                    </Typography>
                                </div>
                            </React.Fragment>
                        )}

                        {adData?.other_advertising_platforms?.length > 0 && (
                            <Typography className="font-semibold mt-20">{t("OTHERPLATFORMS")}</Typography>
                        )}
                        <ul className="mt-10 grid gap-10">
                            {adData?.other_advertising_platforms?.map((item, index) => {
                                return (item?.action_type != "call" && item?.action_type != "chat" && item?.action_type != "share" && item?.action_type != "view") && (
                                    <li key={index}>
                                        {item?.action_type == "vote" ? (
                                            <Typography className="font-medium">
                                                {t("ENABLEDFORVOTE")}
                                            </Typography>
                                        ) : (
                                            <Typography className="font-medium">
                                                {formattedTitle(item?.action_type)}: {item?.link}
                                            </Typography>
                                        )}
                                    </li>
                                )
                            })}
                        </ul>
                    </div>
                </CardContent>
            </Card>
        )
}

export default AdvertisementDetail