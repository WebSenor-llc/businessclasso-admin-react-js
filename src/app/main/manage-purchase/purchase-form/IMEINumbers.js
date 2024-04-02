import { Controller } from "react-hook-form"
import { TextField } from "@mui/material"

function IMEINumbers({ t, products, control, errors, watch, isDuplicateSerail, setIsDuplicateSerial }) {

    function checkIsUniqueSerail() {
        const temp = watch("imei_no")?.map(item => item?.no)
        const isUnique = temp?.every((item, i) => temp?.indexOf(item) == i)
        const isExist = products?.some(item => item?.imei == imei)
        setIsDuplicateSerial(!isUnique || isExist)
    }

    return (
        <div className="my-10">
            <div className="grid md:grid-cols-3 gap-10">
                {watch("imei_no")?.map((_, index) => {
                    return (
                        <Controller
                            key={index}
                            control={control}
                            defaultValue=""
                            name={`imei_no[${index}].no`}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    label={`${t("IMEINO")} ${index + 1}`}
                                    type="text"
                                    variant="outlined"
                                    onChange={(e) => {
                                        field.onChange(e)
                                        checkIsUniqueSerail()
                                    }}
                                    error={Boolean(errors?.imei_no?.[index]?.no)}
                                    helperText={errors?.imei_no?.[index]?.no?.message}
                                />
                            )}
                        />
                    )
                })}
            </div>
            {isDuplicateSerail && (
                <Typography className="mt-5 text-red-600 text-sm">
                    {t("SEARIALSHOULDUNIQUE")}
                </Typography>
            )}
        </div>
    )
}

export default IMEINumbers