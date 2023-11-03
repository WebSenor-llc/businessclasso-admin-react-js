import { Button, Typography } from "@mui/material"
import { showMessage } from "app/store/fuse/messageSlice"
import store from "app/store/index"
import { useEffect, useState } from "react"
import SingleBannerPreview from "src/app/common/single-banner-preview/SingleBannerPreview"
import apiService from "src/app/services/apiService/apiService"
import FilePresentOutlinedIcon from '@mui/icons-material/FilePresentOutlined';

const imageExtensions = ['JPEG', 'JPG', 'PNG', 'GIF', 'SVG', 'ICON', '']
const videoExtensions = ['WMV', 'AVI', 'AVCHD', 'FLV', 'MKV', 'MP4']
const docExtensions = ['PDF', 'DOC', 'ZIP', 'CVS', 'TEXT', 'TXT', 'XLS', 'XLSX', 'XLSM']

function ImageVideoMessage({ data, user, fetchChatData }) {
    const [video, setVideo] = useState('')
    const [image, setImage] = useState('')
    const [docFile, setDocFile] = useState('')
    const [loading, setLoading] = useState(false)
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

    const handleUpdateAdRequest = (item_data, type) => {
        setLoading(true)
        const _form = new FormData()
        _form.append('id', data?.item_id)
        _form.append('status', type)
        apiService.updateRequestAdDesign(item_data?.printing_side ? "printing_request" : "ad_design", _form).then(res => {
            if (res?.code == 200) {
                fetchChatData()
                store.dispatch(
                    showMessage({
                        message:
                            type == 'Design_Rejected' ?
                                "Design rejected successfully" :
                                "Design accepted successfully",
                        variant: 'success'
                    })
                )
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    return (
        <div>
            <SingleBannerPreview
                show={showPreview}
                setShow={setShowPreview}
                data={previewData}
            />

            {image && (
                <div className="h-[300px] cursor-pointer leading-tight whitespace-pre-wrap my-10"
                    onClick={() => {
                        setPreviewData({ type: "Image", url: image })
                        setShowPreview(true)
                    }}
                >
                    <img
                        src={image}
                        alt=""
                        className="w-full h-full object-cover rounded-md"
                    />
                </div>
            )}

            {video && (
                <div className="h-[300px] cursor-pointer leading-tight whitespace-pre-wrap my-10"
                    onClick={() => {
                        setPreviewData({ type: "Video", url: video })
                        setShowPreview(true)
                    }}
                >
                    <video
                        src={video}
                        controls={false}
                        className="h-full w-full rounded-md"
                    ></video>
                </div>
            )}

            {docFile && (
                <button
                    className="flex items-center gap-5 text-gray-600 rounded-md font-medium p-10 bg-white"
                    onClick={() => window.open(docFile)}
                >
                    <FilePresentOutlinedIcon /> {docFile}
                </button>
            )}

            {(data?.item_data?.status == 'Design_Accept' ||
                data?.item_data?.status == 'Design_Rejected') && (
                    <Typography className="mt-5 italic text-gray-600 font-semibold">
                        This design has been
                        {data?.item_data?.status == 'Design_Accept' ?
                            " accepted." : " rejected."}
                    </Typography>
                )}

            {data?.item_data?.status == 'Upload' &&
                user?.role[0] == 'vendor' && (
                    <div className="flex items-center gap-5">
                        <Button className="whitespace-nowrap mt-8 mb-16 font-semibold"
                            color="error"
                            onClick={() => handleUpdateAdRequest(data?.item_data, "Design_Rejected")}
                            disabled={loading ? true : false}
                        >
                            Reject
                        </Button>
                        <Button
                            className="whitespace-nowrap mt-8 mb-16 font-semibold"
                            color="secondary"
                            disabled={loading ? true : false}
                            onClick={() => handleUpdateAdRequest(data?.item_data, "Design_Accept")}
                        >
                            Accept
                        </Button>
                    </div>
                )}
        </div>
    )
}

export default ImageVideoMessage