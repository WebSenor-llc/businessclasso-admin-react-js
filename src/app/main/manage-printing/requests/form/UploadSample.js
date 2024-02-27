import FuseSvgIcon from "@fuse/core/FuseSvgIcon"
import { Box, Button, Typography, lighten } from "@mui/material"

function UploadSample({ t, setValue, watch, setSamples, samples, errors }) {
    const handleFileChange = (e) => {
        if (e.target.files[0]) {
            const temp = [...samples]
            if (temp.length < 3) {
                temp.push(e.target.files[0])
                setSamples(temp)
                setValue("samples", temp)
            }
        }
    }

    const handleRemoveBanners = (index) => {
        const updated = samples.filter((item, key) => index != key && item)
        setValue("samples", updated)
        setSamples(updated)
    }

    return (
        <div>
            {watch("isUploadSample") && (
                <>
                    <Typography className="mx-4 font-medium">Upload your sample here.</Typography>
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
                                accept={"image/*"}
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
                        {samples?.length > 0 &&
                            samples?.map((item, index) => {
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

            {errors?.samples?.message && samples?.length == 0 && (
                <Typography className="text-red-600 text-sm">
                    {errors?.samples?.message}
                </Typography>
            )}
        </div>
    )
}

export default UploadSample