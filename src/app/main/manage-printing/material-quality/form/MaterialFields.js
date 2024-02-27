import { Button, TextField } from "@mui/material"
import { Controller, useFieldArray } from "react-hook-form"

function MaterialFields({ t, control, errors, material_id }) {
    const { fields, append, remove } = useFieldArray({ control, name: 'dynamicFields' })

    const handleAppend = () => {
        append({ title: '', image: '', isUpload: false })
    }

    const handleRemove = (index) => {
        remove(index)
    }

    return (
        fields?.map((field, index) => {
            return (
                <div className="w-full flex items-center gap-20" key={field.id}>
                    <Controller
                        name={`dynamicFields[${index}].quality`}
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label={t("QUALITY")}
                                type="text"
                                variant="outlined"
                                className="w-full"
                                error={errors?.dynamicFields?.[index]?.quality?.message}
                                helperText={errors?.dynamicFields?.[index]?.quality?.message || ""}
                            />
                        )}
                    />

                    {!material_id && (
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
                    )}
                </div>
            )
        })
    )
}

export default MaterialFields