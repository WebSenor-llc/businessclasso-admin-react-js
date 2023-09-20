import FuseSvgIcon from "@fuse/core/FuseSvgIcon"
import { Box, Button, Typography, lighten } from "@mui/material"
import { showMessage } from "app/store/fuse/messageSlice"
import store from "app/store/index"

function UploadFinalBanner({ setValue, watch, setFinalBanners, finalBanners, errors }) {
    const handleFileChange = (e) => {
        if (e.target.files[0]) {
            if (watch("ad_type")?.id == 'Video') {
                setFinalBanners([e.target.files[0]])
                setValue("finalBanners", [e.target.files[0]])
            } else {
                const temp = [...finalBanners]
                if (temp.length < 3) {
                    temp.push(e.target.files[0])
                    setFinalBanners(temp)
                    setValue("finalBanners", temp)
                } else {
                    store.dispatch(showMessage({ message: "Only 3 design you can upload.", variant: 'error' }))
                }
            }
        }
    }

    const handleRemoveBanners = (index) => {
        const updated = finalBanners.filter((item, key) => index != key && item)
        setValue("finalBanners", updated)
        setFinalBanners(updated)
    }

    return (
        <div>
            {watch("isFinalSample") && (
                <>
                    <Typography className="mx-4 font-medium">Upload your final banners here.</Typography>
                    <div className="mt-10">
                        <Box
                            sx={{
                                backgroundColor: (theme) =>
                                    theme.palette.mode === "light"
                                        ? lighten(theme.palette.background.default, 0.4)
                                        : lighten(theme.palette.background.default, 0.02),
                            }}
                            component="label"
                            htmlFor="button-file"
                            className="productImageUpload flex items-center justify-center relative 
                                    min-w-128 w-128 h-128 rounded-16 mx-12 mb-24 overflow-hidden cursor-pointer 
                                    shadow hover:shadow-lg"
                        >
                            <input
                                accept={
                                    watch("ad_type")?.id !== "Video"
                                        ? "image/*"
                                        : "video/mp4,video/x-m4v,video/*"
                                }
                                className="hidden"
                                id="button-file"
                                type="file"
                                onChange={handleFileChange}
                            />
                            <FuseSvgIcon size={32} color="action">
                                heroicons-outline:upload
                            </FuseSvgIcon>
                        </Box>
                    </div>
                    <div className="flex items-center gap-10 flex-wrap">
                        {finalBanners?.length > 0 &&
                            finalBanners?.map((item, index) => {
                                return (
                                    <div key={index} className="relative">
                                        {watch("ad_type")?.id == "Video" ? (
                                            <video
                                                src={
                                                    item?.banner_id
                                                        ? item?.url
                                                        : URL.createObjectURL(item)
                                                }
                                                controls={false}
                                                className="h-[250px] rounded-md ml-4"
                                            ></video>
                                        ) : (
                                            <img
                                                src={
                                                    item?.banner_id
                                                        ? item?.url
                                                        : URL.createObjectURL(item)
                                                }
                                                className="h-[250px] w-[250px] rounded-md ml-4"
                                            />
                                        )}

                                        <Button
                                            color="secondary"
                                            onClick={() => handleRemoveBanners(index)}
                                        >
                                            Remove
                                        </Button>
                                    </div>
                                );
                            })}
                    </div>
                </>
            )}

            {errors?.finalBanners?.message && finalBanners?.length == 0 && (
                <Typography className="text-red-600 text-sm">
                    {errors?.finalBanners?.message}
                </Typography>
            )}
        </div>
    )
}

export default UploadFinalBanner