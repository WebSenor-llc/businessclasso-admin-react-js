import { Typography } from "@mui/material"
import { useEffect, useState } from "react"
import SingleBannerPreview from "src/app/common/single-banner-preview/SingleBannerPreview"

const imageExtensions = ['JPEG', 'JPG', 'PNG', 'GIF', 'SVG', 'ICON', '']
const videoExtensions = ['WMV', 'AVI', 'AVCHD', 'FLV', 'MKV', 'MP4']
const docExtensions = ['PDF', 'DOC', 'ZIP', 'CVS', 'TEXT', 'TXT', 'XLS', 'XLSX', 'XLSM']

function ImageVideoMessage({ data }) {
    const [video, setVideo] = useState('')
    const [image, setImage] = useState('')
    const [docFile, setDocFile] = useState('')
    const [showPreview, setShowPreview] = useState(false)
    const [previewData, setPreviewData] = useState({ type: '', url: '' })

    useEffect(() => {
        if (data) {
            const splitted = data?.text?.split(".")
            const extension = splitted[splitted?.length - 1]
            if (videoExtensions?.includes(extension?.toUpperCase())) {
                setVideo(data?.message)
            } else if (imageExtensions?.includes(extension?.toUpperCase())) {
                setImage(data?.message)
            } else if (docExtensions?.includes(extension?.toUpperCase())) {
                setDocFile(data?.message)
            }
        }
    }, [])

    return (
        <div>
            <SingleBannerPreview
                show={showPreview}
                setShow={setShowPreview}
                data={previewData}
            />

            {data?.content_type == 'image' ? (
                <div className="h-[300px] cursor-pointer leading-tight whitespace-pre-wrap"
                    onClick={() => {
                        setPreviewData({ type: "Image", url: data?.message })
                        setShowPreview(true)
                    }}
                >
                    <img
                        src={data?.message}
                        alt=""
                        className="w-full h-full object-cover rounded-md"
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
                        src={data?.message}
                        controls={false}
                        className="h-full w-full rounded-md"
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