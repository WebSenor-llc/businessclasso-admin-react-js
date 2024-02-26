import { Typography } from "@mui/material"
import dayjs from "dayjs"
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal"
import formattedTitle from "src/utils/formattedTitle"
import FilterAltIcon from "@mui/icons-material/FilterAlt";

function ViewUnApprovedAd({ t, adData, show, setShow }) {
    return (
        <CommonActionModal
            open={show}
            minWidth={"50%"}
            handleClose={() => setShow(false)}
            title={t("ADVERTISEMENTDETAIL")}
            content={
                <div>
                    {adData?.ad_type == "Banner" && (
                        <div className="w-full h-[300px]">
                            <img
                                src={adData?.images?.[0]?.image_src}
                                className="w-full h-full object-contain rounded-md"
                            />
                        </div>
                    )}
                    {adData?.ad_type == "Banners" && (
                        <div className="flex items-center gap-10">
                            {adData?.images?.map((banner, index) => {
                                return (
                                    <div key={index} className="w-full h-[300px]">
                                        <img
                                            src={banner?.image_src}
                                            className="w-full h-full object-contain rounded-md"
                                        />
                                    </div>
                                )
                            })}
                        </div>
                    )}
                    {adData?.ad_type == "Video" && (
                        <video
                            autoPlay
                            controls
                            src={adData?.images?.[0]?.image_src}
                            className="w-full h-[350px] rounded-md object-cover"
                        />
                    )}

                    <div className="mt-10 grid gap-10">
                        <div className="grid grid-cols-2 gap-10">
                            <Typography className="font-medium">{t("CAMPAIGNNAME")}: {adData?.campaign_name}</Typography>
                            <Typography className="font-medium">{t("ADVERTISEMENTTYPE")}: {adData?.ad_type == "Banners" ? t("DOUBLEBANNERS") : adData?.ad_type}</Typography>
                        </div>
                        <div className="grid grid-cols-2 gap-10">
                            <Typography className="font-medium">{t("PREPAIDBUDGET")}: {(parseFloat(adData?.total_budget))?.toFixed(2)}</Typography>
                            <Typography className="font-medium">{t("POSTPAIDBUDGET")}: {adData?.postpaid_budget ? (parseFloat(adData?.postpaid_budget))?.toFixed(2) : 0}</Typography>
                        </div>
                        <div className="grid grid-cols-2 gap-10">
                            <Typography className="font-medium">{t("CREATEDBY")}: {adData?.store?.business_name ? adData?.store?.business_name : adData?.user?.name}</Typography>
                            <Typography className="font-medium">{t("CREATEDON")}: {dayjs(adData?.create_at).format("DD MM YYYY HH:mm A")}</Typography>
                        </div>
                        <div className="grid grid-cols-2 gap-10">
                            <Typography className="font-medium">{t("NUMBEROFVIEWS")}: {adData?.total_viewers}</Typography>
                        </div>
                        <div className="grid grid-cols-2 gap-10">
                            {adData?.captions && (
                                <Typography className="font-medium">{t("CAPTION")}: {adData?.captions}</Typography>
                            )}
                            {adData?.campaign_description && (
                                <Typography className="font-medium">{t("DESCRIPTION")}: {adData?.campaign_description}</Typography>
                            )}
                        </div>
                    </div>

                    <div className="mt-10">
                        <div className="text-18 font-600">
                            <FilterAltIcon className="text-gray-400" /> {t("SELECTEDFILTERS")}
                        </div>
                        {adData?.location?.length > 0 && (
                            <div className="mt-10">
                                <Typography className="md:text-18 font-medium">{t("LOCATIONS")}</Typography>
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

                    {adData?.other_advertising_platforms?.length > 0 && (
                        <Typography className="font-semibold mt-10">{t("OTHERPLATFORMS")}</Typography>
                    )}
                    <ul className="mt-10 grid gap-10">
                        {adData?.other_advertising_platforms?.map((item, index) => {
                            return (item?.action_type != "call" && item?.action_type != "chat" && item?.action_type != "share" && item?.action_type != "view") && (
                                <li key={index}>
                                    <Typography className="font-medium">
                                        {formattedTitle(item?.action_type)}: {item?.link}
                                    </Typography>
                                </li>
                            )
                        })}
                    </ul>
                </div>
            }
        />
    )
}

export default ViewUnApprovedAd