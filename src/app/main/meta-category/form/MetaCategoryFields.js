import { Autocomplete, Button, TextField } from "@mui/material";
import { Controller, useFieldArray } from "react-hook-form";
import { status_options } from "./fields_options";

function MetaCategoryFields({ errors, control, meta_category_id }) {
    const { append, remove, fields } = useFieldArray({ control, name: 'dynamicFields' })

    const handleAppend = () => {
        append({
            name: '',
            status: { id: "Active", label: "Active" }
        })
    }

    const handleRemove = (index) => {
        remove(index)
    }

    return (
        fields?.map((field, index) => {
            return (
                <div className="flex gap-5" key={field.id}>
                    <div className="grid lg:grid-cols-2 gap-20 w-full">
                        <Controller
                            name={`dynamicFields[${index}].name`}
                            defaultValue=""
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    label="Title"
                                    type="text"
                                    variant="outlined"
                                    error={errors?.dynamicFields?.[index]?.name?.message}
                                    helperText={errors?.dynamicFields?.[index]?.name?.message || ""}
                                />
                            )}
                        />

                        <Controller
                            name={`dynamicFields[${index}].status`}
                            defaultValue=""
                            control={control}
                            render={({ field: { onChange, value } }) => (
                                <Autocomplete
                                    onChange={(event, item) => {
                                        onChange(item);
                                    }}
                                    value={value}
                                    options={status_options}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            label="Status"
                                            error={Boolean(errors?.dynamicFields?.[index]?.status?.id?.message)}
                                            helperText={errors?.dynamicFields?.[index]?.status?.id?.message || ""}
                                        />
                                    )}
                                />
                            )}
                        />
                    </div>

                    {!meta_category_id && (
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

export default MetaCategoryFields