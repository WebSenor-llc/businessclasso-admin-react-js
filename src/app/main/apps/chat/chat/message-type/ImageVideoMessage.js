import { Typography } from "@mui/material"
import { useState } from "react"
import SingleBannerPreview from "src/app/common/single-banner-preview/SingleBannerPreview"

function ImageVideoMessage({ data }) {
    const [showPreview, setShowPreview] = useState(false)
    const [previewData, setPreviewData] = useState({ type: '', url: '' })

    return (
        <div>
            <SingleBannerPreview
                show={showPreview}
                setShow={setShowPreview}
                data={previewData}
            />

            {data?.content_type == 'image' ? (
                <div className="h-[300px] w-[70%] cursor-pointer leading-tight whitespace-pre-wrap"
                    onClick={() => {
                        setPreviewData({ type: "Image", url: data?.message })
                        setShowPreview(true)
                    }}
                >
                    <img
                        src={data?.message}
                        alt=""
                        className="w-full h-full rounded-md"
                    />
                </div>
            ) : (
                <div className="h-[300px] cursor-pointer leading-tight whitespace-pre-wrap"
                    onClick={() => {
                        setPreviewData({ type: "Video", url: data?.message })
                        setShowPreview(true)
                    }}
                >
                    <video
                        src={
                            item?.banner_id
                                ? item?.url
                                : URL.createObjectURL(item)
                        }
                        controls={false}
                        className="h-full w-full rounded-md ml-4"
                    ></video>
                </div>
            )}

            {(data?.item_data?.status == 'Design_Accept' ||
                data?.item_data?.status == 'Design_Rejected') && (
                    <Typography className="mt-5 italic text-gray-600 font-semibold">
                        This design has been
                        {data?.item_data?.status == 'Design_Accept' ?
                            " accepted." : " rejected."}
                    </Typography>
                )}
        </div>
    )
}

export default ImageVideoMessage