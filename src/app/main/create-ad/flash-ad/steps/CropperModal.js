import { useRef, useState } from "react";
import { Cropper } from "react-cropper";
import { Button } from "@mui/material"
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal"

function CropperModal({ watch, show, handleRemoveMedia, setShow, banners, setValue, setBanners, croppedImg, setCroppedImg, selectedAspectRatio, setSelectedAspectRatio, bannerStyles, setBannerStyles, setSingleBanner, singleBanner }) {
    const cropperRef = useRef(null);
    const cropperRef1 = useRef(null);

    const aspectRatios = [
        { width: 1, height: 1, name: "1:1" },
        //{ width: 2, height: 3, name: "2:3" },
        { width: 3, height: 2, name: "3:2" },
        { width: 4, height: 3, name: "4:3" },
        //{ width: 3, height: 4, name: "3:4" },
        { width: 16, height: 9, name: "16:9" },
        //{ width: 9, height: 16, name: "9:16" },
    ];
    const selectAspectRatio = (ratio) => {
        let aspectRatio = ratio?.width / ratio?.height;
        setSelectedAspectRatio(aspectRatio);
    };

    let imgRes;
    const crop = (e) => {
        const { detail } = e;
        imgRes = {
            width: Math.ceil(detail?.width),
            height: Math.ceil(detail?.height),
        };
        setValue("ads_img_details", imgRes);
    };

    const onCrop = (type) => {
        let cropper = "";
        if (type == "single") {
            cropper = cropperRef?.current?.cropper;
        } else if (type == "multi") {
            cropper = cropperRef1?.current?.cropper;
        }
        let newImg = "";
        if (bannerStyles?.width && bannerStyles?.height) {
            newImg = cropper
                ?.getCroppedCanvas({
                    width: bannerStyles?.width,
                    height: bannerStyles?.height,
                })
                ?.toDataURL();
        } else {
            newImg = cropper?.getCroppedCanvas()?.toDataURL();
        }

        fetch(newImg)
            .then((res) => res.blob())
            .then((blob) => {
                newImg = new File([blob], "File name", {
                    type: "image/png",
                });
                setCroppedImg([...croppedImg, { url: newImg }]);
                setBanners([...croppedImg, { url: newImg }]);
                setValue("banners", [...croppedImg, { url: newImg }]);
            });
        if (croppedImg?.length == 0) {
            setBannerStyles(imgRes);
        }
        setSingleBanner([]);
    };

    function handleClose() {
        setShow(false)
        if (watch("ad_type")?.id == "Banner") {
            setCroppedImg([])
            setValue("banners", [])
            setBanners([])
        } else {
            setCroppedImg([...croppedImg])
            setValue("banners", [...banners])
            setBanners([...banners])
        }
    }

    return (
        <CommonActionModal
            open={show}
            handleClose={handleClose}
            content={
                <div>
                    {watch("ad_type")?.id === "Banners" && (
                        <div className="flex gap-5">
                            {aspectRatios.map((el) => {
                                return (
                                    <div
                                        className={`border rounded-md p-10 px-16 ${selectedAspectRatio.width === el.width &&
                                            selectedAspectRatio.height === el.height
                                            ? "bg-primary"
                                            : "bg-gray-300"
                                            }  border-black cursor-pointer`}
                                        onClick={() => {
                                            setSelectedAspectRatio({
                                                width: el.width,
                                                height: el.height,
                                            });
                                        }}
                                    >
                                        {el.name}
                                    </div>
                                );
                            })}
                        </div>
                    )}

                    {watch("ad_type")?.id == "Banner" && (
                        <Cropper
                            ref={cropperRef}
                            src={
                                banners?.[0]?.primary_key
                                    ? banners?.[0]?.url
                                    : URL.createObjectURL(banners?.[0]?.url)
                            }
                            style={{ height: 400, width: "100%" }}
                            //aspectRatio={selectedAspectRatio}
                            guides={true}
                            scale={1}
                            viewMode={2}
                            crop={crop}
                        />
                    )}

                    {watch("ad_type")?.id == "Banners" && (
                        <Cropper
                            ref={cropperRef1}
                            src={
                                singleBanner?.[0]?.url &&
                                URL.createObjectURL(singleBanner?.[0]?.url)
                            }
                            style={{ height: 450, width: "100%" }}
                            /*   aspectRatio={"2:2"}
                            initialAspectRatio={'2:2'} */
                            guides={true}
                            cropBoxResizable={false}
                            aspectRatio={
                                selectedAspectRatio.width / selectedAspectRatio.height
                            } // Adjust the ratio as needed
                            autoCropArea={1}
                            dragMode="move"
                            scalable={true}
                            cropBoxMovable={true}
                            crop={crop}
                        />
                    )}
                </div>
            }
            actions={
                <>
                    <Button
                        variant="contained"
                        className="mr-4 mt-8"
                        color="secondary"
                        onClick={() => onCrop(watch("ad_type")?.id == "Banner" ? "single" : "multi")}
                    >
                        Crop
                    </Button>
                    <Button
                        variant="contained"
                        className="mr-4 mt-8 primary-color"
                        color="secondary"
                        onClick={() => handleRemoveMedia(singleBanner?.[0], 0)}
                    >
                        Remove
                    </Button>
                </>
            }
        />
    )
}

export default CropperModal