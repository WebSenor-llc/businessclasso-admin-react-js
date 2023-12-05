import { Button, TextField } from "@mui/material"
import { Controller, useFieldArray } from "react-hook-form"

function CategoryFields({ category_id, control, errors }) {
    const { append, remove, fields } = useFieldArray({
        control,
        name: 'dynamicFields'
    })

    const handleAddFields = () => {
        append({ name: '', description: '' })
    }

    return fields?.map((field, index) => {
        return (
            <div className="flex gap-4 w-full">
                <div className="grid lg:grid-cols-2 w-full gap-10" key={field.id}>
                    <Controller
                        name={`dynamicFields[${index}].name`}
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                className="mx-4 mt-8 mb-16"
                                label="Product Category Name"
                                type="text"
                                variant="outlined"
                                error={Boolean(
                                    errors?.dynamicFields?.[index]?.name?.message
                                )}
                                helperText={
                                    errors?.dynamicFields?.[index]?.name?.message
                                }
                            />
                        )}
                    />

                    <Controller
                        name={`dynamicFields[${index}].description`}
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                className="mx-4 mt-8 mb-16"
                                label="Description"
                                type="text"
                                variant="outlined"
                                error={Boolean(
                                    errors?.dynamicFields?.[index]?.description?.message
                                )}
                                helperText={
                                    errors?.dynamicFields?.[index]?.description?.message
                                }
                            />
                        )}
                    />
                </div>

                {!category_id && (
                    <>
                        {index === 0 ? (
                            <Button
                                className="whitespace-nowrap mx-4 mt-8 mb-16 font-semibold"
                                variant="contained"
                                color="secondary"
                                onClick={handleAddFields}
                            >
                                +
                            </Button>
                        ) : (
                            <Button
                                className="whitespace-nowrap mx-4 mt-8 mb-16 font-semibold"
                                variant="contained"
                                color="error"
                                onClick={() => remove(index)}
                            >
                                -
                            </Button>
                        )}
                    </>
                )}
            </div>
        )
    })
}

export default CategoryFields