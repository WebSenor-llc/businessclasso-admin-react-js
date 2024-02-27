import { Button, TextField } from "@mui/material"
import { Controller, useFieldArray } from "react-hook-form"

function SizeFields({ t, control, errors, size_id }) {
    const { fields, append, remove } = useFieldArray({ control, name: "dynamicFields" })

    const handleAppend = () => {
        append({ size: '' })
    }

    const handleRemove = (index) => {
        remove(index)
    }

    return (
        fields?.map((field, index) => {
            return (
                <div className="flex gap-20" key={field.id}>
                    <Controller
                        name={`dynamicFields[${index}].size`}
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label={t("SIZE")}
                                type="text"
                                variant="outlined"
                                className="w-[50%]"
                                error={errors?.dynamicFields?.[index]?.size?.message}
                                helperText={errors?.dynamicFields?.[index]?.size?.message || ""}
                            />
                        )}
                    />

                    {!size_id && (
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

export default SizeFields