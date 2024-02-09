import { TextField } from "@mui/material"
import { Controller, useFieldArray } from "react-hook-form"

function PriceFields({ control, errors, }) {
    const { fields } = useFieldArray({ control, name: 'dynamicFields' })
    const handleKeyPress = (event) => {
        if (event.key === '-' || event.key === 'e' || event.key === 'E') {
            event.preventDefault();
        }
    };


    return (
        fields?.map((field, index) => (
            <div className="grid lg:grid-cols-2 gap-20 mt-32" key={field?.id}>
                <Controller
                    control={control}
                    name={`dynamicFields[${index}].feature`}
                    defaultValue=""
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label="Feature"
                            type="text"
                            variant="outlined"
                            InputProps={{ readOnly: true }}
                        />
                    )}
                />

                <Controller
                    control={control}
                    name={`dynamicFields[${index}].material`}
                    defaultValue=""
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label="Material"
                            type="text"
                            variant="outlined"
                            InputProps={{ readOnly: true }}
                        />
                    )}
                />

                <Controller
                    control={control}
                    name={`dynamicFields[${index}].quality`}
                    defaultValue=""
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label="Product Quality"
                            type="text"
                            variant="outlined"
                            InputProps={{ readOnly: true }}
                        />
                    )}
                />

                <Controller
                    control={control}
                    name={`dynamicFields[${index}].size`}
                    defaultValue=""
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label="Size"
                            type="text"
                            variant="outlined"
                            InputProps={{ readOnly: true }}
                        />
                    )}
                />

                <Controller
                    control={control}
                    name={`dynamicFields[${index}].price`}
                    defaultValue=""
                    render={({ field }) => (
                        <TextField
                            {...field}
                            label="Price"
                            type="number"
                            InputProps={{
                                inputProps: {
                                    min: 0,
                                    inputMode: 'numeric',
                                },
                                onKeyPress: handleKeyPress,
                            }}
                            variant="outlined"
                            error={errors?.dynamicFields?.[index]?.price?.message}
                            helperText={errors?.dynamicFields?.[index]?.price?.message || ""}
                        />
                    )}
                />
            </div>
        ))
    )
}

export default PriceFields