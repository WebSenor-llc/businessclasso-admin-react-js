import { Typography } from "@mui/material"
import dayjs from "dayjs"
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal"
import formattedTitle from "src/utils/formattedTitle"

function ViewUnApprovedAd({ adData, show, setShow }) {
    return (
        <CommonActionModal
            open={show}
            handleClose={() => setShow(false)}
            title="Advertisement Detail"
            content={
                <div>
                    {(adData?.ad_type == "Banner" || adData?.ad_type == "Banners") && (
                        <div className="w-full h-[300px]">
                            <img
                                src={adData?.images?.[0]?.image_src}
                                className="w-full h-full object-cover rounded-md"
                            />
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
                            <Typography className="font-medium">Campaign Name: {adData?.campaign_name}</Typography>
                            <Typography className="font-medium">Advertisement Type: {adData?.ad_type}</Typography>
                        </div>
                        <div className="grid grid-cols-2 gap-10">
                            <Typography className="font-medium">Prepaid Budget: {(parseFloat(adData?.total_budget))?.toFixed(2)}</Typography>
                            <Typography className="font-medium">Postpaid Budget: {adData?.postpaid_budget ? (parseFloat(adData?.postpaid_budget))?.toFixed(2) : 0}</Typography>
                        </div>
                        <div className="grid grid-cols-2 gap-10">
                            <Typography className="font-medium">Created By: {adData?.store?.business_name}</Typography>
                            <Typography className="font-medium">Created On: {dayjs(adData?.create_at).format("DD MM YYYY HH:mm A")}</Typography>
                        </div>
                    </div>

                    {adData?.other_advertising_platforms?.length > 0 && (
                        <Typography className="font-semibold mt-10">Other Platforms</Typography>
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