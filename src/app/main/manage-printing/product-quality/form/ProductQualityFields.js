import FuseSvgIcon from "@fuse/core/FuseSvgIcon"
import { Box, Button, TextField, Typography, lighten } from "@mui/material"
import clsx from "clsx"
import { Controller, useFieldArray } from "react-hook-form"

function ProductQualityFields({ control, errors, setValue, product_id, watch }) {
    const { fields, append, remove } = useFieldArray({ control, name: 'dynamicFields' })

    const handleAppend = () => {
        append({ title: '', image: '', isUpload: false })
    }

    const handleRemove = (index) => {
        remove(index)
    }

    const handleFileChange = (e, index) => {
        const file = e.target.files[0]
        setValue(`dynamicFields[${index}].image`, file)
        setValue(`dynamicFields[${index}].isUpload`, true)
    }

    const handleRemoveImage = (index) => {
        setValue(`dynamicFields[${index}].image`, '')
    }

    return (
        fields?.map((field, index) => {
            return (
                <div className="w-full flex items-center gap-10" key={field.id}>
                    <div className="flex items-center gap-10 mt-10 w-full">
                        <Controller
                            name={`dynamicFields[${index}].title`}
                            defaultValue=""
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    label="Title"
                                    type="text"
                                    variant="outlined"
                                    className="w-full"
                                    error={errors?.dynamicFields?.[index]?.title?.message}
                                    helperText={errors?.dynamicFields?.[index]?.title?.message || ""}
                                />
                            )}
                        />

                        <div>
                            {watch(`dynamicFields[${index}].image`) ? (
                                <div>
                                    <img
                                        src={watch(`dynamicFields[${index}].isUpload`)
                                            ? URL.createObjectURL(watch(`dynamicFields[${index}].image`))
                                            : watch(`dynamicFields[${index}].image`)}
                                        alt=""
                                        className="min-w-[100px] w-[100px] h-[90px]"
                                    />
                                    <Button
                                        size="small"
                                        variant="text"
                                        color="secondary"
                                        onClick={() => handleRemoveImage(index)}
                                    >
                                        Remove
                                    </Button>
                                </div>
                            ) : (
                                <Box
                                    sx={{
                                        backgroundColor: (theme) =>
                                            theme.palette.mode === "light"
                                                ? lighten(theme.palette.background.default, 0.4)
                                                : lighten(theme.palette.background.default, 0.02),
                                    }}
                                    component="label"
                                    htmlFor="button-file"
                                    className={clsx("productImageUpload flex items-center justify-center relative min-w-[100px] w-[100px] h-[90px] rounded-16 overflow-hidden cursor-pointer shadow hover:shadow-lg border", !watch(`dynamicFields[${index}].image`) && errors?.dynamicFields?.[index]?.image ? "border border-red-600" : "")}
                                >
                                    <input
                                        accept={"image/*"}
                                        className="hidden"
                                        id="button-file"
                                        type="file"
                                        onChange={(e) => handleFileChange(e, index)}
                                    />
                                    <FuseSvgIcon size={18} color="action">
                                        heroicons-outline:upload
                                    </FuseSvgIcon>
                                </Box>
                            )}

                            {!watch(`dynamicFields[${index}].image`) && errors?.dynamicFields?.[index]?.image && (
                                <Typography className="text-red-600">
                                    {errors?.dynamicFields?.[index]?.image?.message}
                                </Typography>
                            )}
                        </div>
                    </div>

                    {
                        !product_id && (
                            <>
                                {index == 0 ? (
                                    <Button
                                        className="whitespace-nowrap mx-4 mt-8 mb-16 font-semibold"
                                        variant="contained"
                                        color="secondary"
                                        onClick={handleAppend}
                                    >
                                        +
                                    </Button>
                                ) : (
                                    <Button
                                        className="whitespace-nowrap mx-4 mt-8 mb-16 font-semibold"
                                        variant="contained"
                                        color="error"
                                        onClick={() => handleRemove(index)}
                                    >
                                        -
                                    </Button>
                                )}
                            </>
                        )
                    }
                </div >
            )
        })
    )
}

export default ProductQualityFields