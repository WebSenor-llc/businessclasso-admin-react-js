import { Autocomplete, TextField } from "@mui/material"
import { Controller, useFieldArray } from "react-hook-form"

function ProductFields({ control, errors, setValue, getValues, productOptions, watch }) {
    const { fields, append, remove } = useFieldArray({
        control,
        name: "dynamicFields"
    })

    const calculateAmount = () => {
        const dynamicFields = getValues('dynamicFields')
        let total = 0
        dynamicFields?.map((item, index) => {
            const { price, quantity } = item
            const parsedPrice = parseInt(price)
            const parsedQuantity = parseInt(quantity)
            const amount = isNaN(price) || isNaN(quantity) ? 0 : parsedPrice * parsedQuantity
            setValue(`dynamicFields[${index}].amount`, (parseFloat(amount)).toFixed(2))
            total += amount
            setValue("payable_amount", (parseFloat(total)).toFixed(2))
            setValue("total", (parseFloat(total)).toFixed(2))
        })
    }

    function handleReturnQuantityChange(newQty, index) {
        if (newQty) {
            const amount = getValues(`dynamicFields[${index}].price`)
            setValue(`dynamicFields[${index}].return_qty`, newQty)
            setValue(`dynamicFields[${index}].amount`, amount * newQty)
        }
    }

    return fields?.map((field, index) => {
        return (
            <div key={field.id} className="mt-20">
                <div className="grid lg:grid-cols-3 gap-20 mt-10">
                    <Controller
                        name={`dynamicFields[${index}].product_id`}
                        defaultValue=""
                        control={control}
                        render={({ field: { onChange, value } }) => (
                            <Autocomplete
                                options={productOptions}
                                onChange={(event, item) => {
                                    onChange(item);
                                    setValue(`dynamicFields[${index}].stock`, item?.stock || 0)
                                }}
                                value={value}
                                readOnly
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        label="Product"
                                        error={Boolean(
                                            errors?.dynamicFields?.[index]?.product_id
                                        )}
                                        helperText={errors?.dynamicFields?.[index]?.product_id?.id?.message}
                                    />
                                )}
                            />
                        )}
                    />

                    <Controller
                        name={`dynamicFields[${index}].price`}
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                className="mx-4 mt-8 mb-16"
                                label="Price"
                                type="number"
                                variant="outlined"
                                onChange={(e) => {
                                    field.onChange(e);
                                    calculateAmount(index)
                                }}
                                InputProps={{ readOnly: true }}
                                error={Boolean(errors?.dynamicFields?.[index]?.price)}
                                helperText={errors?.dynamicFields?.[index]?.price?.message}
                            />
                        )}
                    />

                    <Controller
                        name={`dynamicFields[${index}].quantity`}
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                className="mx-4 mt-8 mb-16"
                                label="Sold Quantity"
                                type="number"
                                variant="outlined"
                                onChange={(e) => {
                                    field.onChange(e);
                                    calculateAmount(index)
                                }}
                                InputProps={{ readOnly: true }}
                                error={Boolean(errors?.dynamicFields?.[index]?.quantity)}
                                helperText={errors?.dynamicFields?.[index]?.quantity?.message}
                            />
                        )}
                    />

                    {watch("sale_type")?.id != 'Overall' && (
                        <Controller
                            name={`dynamicFields[${index}].return_qty`}
                            defaultValue=""
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    className="mx-4 mt-8 mb-16"
                                    label="Return Quantity"
                                    type="number"
                                    variant="outlined"
                                    onChange={(e) => {
                                        const newValue = e.target.value === '' ? null : parseInt(e.target.value, 10);
                                        field.onChange(newValue);
                                        handleReturnQuantityChange(newValue)
                                    }}
                                    error={Boolean(errors?.dynamicFields?.[index]?.return_qty)}
                                    helperText={errors?.dynamicFields?.[index]?.return_qty?.message}
                                />
                            )}
                        />
                    )}

                    <Controller
                        name={`dynamicFields[${index}].amount`}
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                className="mx-4 mt-8 mb-16"
                                label="Amount"
                                disabled
                                type="number"
                                variant="outlined"
                                InputProps={{ readOnly: true }}
                                error={Boolean(
                                    errors?.dynamicFields?.[index]?.amount
                                )}
                                helperText={
                                    errors?.dynamicFields?.[index]?.amount?.message
                                }
                            />
                        )}
                    />
                </div>
            </div>
        )
    })
}

export default ProductFields