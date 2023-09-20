import { useState } from "react"
import SingleBannerPreview from "src/app/common/single-banner-preview/SingleBannerPreview"

function ImageMessage({ data }) {
    const [showPreview, setShowPreview] = useState(false)
    const [previewData, setPreviewData] = useState({ type: '', url: '' })

    return (
        <>
            <SingleBannerPreview
                show={showPreview}
                setShow={setShowPreview}
                data={previewData}
            />

            <div className="h-[300px] w-[70%] cursor-pointer"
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
        </>
    )
}

export default ImageMessage