import { Controller } from "react-hook-form"
import { TextField } from "@mui/material"

function IMEINumbers({ t, control, errors, watch }) {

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
                                    type="number"
                                    variant="outlined"
                                    error={Boolean(errors?.imei_no?.[index]?.no)}
                                    helperText={errors?.imei_no?.[index]?.no?.message}
                                />
                            )}
                        />
                    )
                })}
            </div>
        </div>
    )
}

export default IMEINumbers