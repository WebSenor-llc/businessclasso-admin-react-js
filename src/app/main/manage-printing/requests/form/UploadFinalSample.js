import FuseSvgIcon from "@fuse/core/FuseSvgIcon"
import { Box, Button, Typography, lighten } from "@mui/material"

function UploadFinalSample({ t, setValue, watch, setFinalSamples, finalSamples, errors }) {
    const handleFileChange = (e) => {
        if (e.target.files[0]) {
            const temp = [...finalSamples]
            if (temp.length < 3) {
                temp.push(e.target.files[0])
                setFinalSamples(temp)
                setValue("finalSamples", temp)
            }
        }
    }

    const handleRemoveBanners = (index) => {
        const updated = finalSamples.filter((item, key) => index != key && item)
        setValue("finalSamples", updated)
        setFinalSamples(updated)
    }

    return (
        <div>
            {watch("isFinalSample") && (
                <>
                    <Typography className="mx-4 font-medium">{t("UPLOADFINALBANNER")}</Typography>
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
                        {finalSamples?.length > 0 &&
                            finalSamples?.map((item, index) => {
                                return (
                                    <div key={index} className="relative">
                                        <img
                                            src={URL.createObjectURL(item)}
                                            className="h-[250px] w-[250px] rounded-md ml-4"
                                        />

                                        <Button
                                            color="secondary"
                                            onClick={() => handleRemoveBanners(index)}
                                        >
                                            {t("REMOVE")}
                                        </Button>
                                    </div>
                                );
                            })}
                    </div>
                </>
            )}

            {errors?.finalSamples?.message && finalSamples?.length == 0 && (
                <Typography className="text-red-600 text-sm">
                    {errors?.finalSamples?.message}
                </Typography>
            )}
        </div>
    )
}

export default UploadFinalSample