import { FormControl, FormControlLabel, Radio, RadioGroup, Typography } from "@mui/material"
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers"
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs"
import { DemoContainer } from "@mui/x-date-pickers/internals/demo"
import { Controller } from "react-hook-form"

function PauseContent({ t, control, errors, setValue, watch }) {
    return (
        <div>
            <Typography className="mb-20">
                {t("RESUMEADMESSAGE")}
            </Typography>

            <div className="grid lg:grid-cols-2 gap-10">
                <FormControl>
                    <RadioGroup
                        aria-labelledby="demo-radio-buttons-group-label"
                        name="radio-buttons-group"
                        defaultValue={watch("date_type")}
                        onChange={(e) => setValue("date_type", e.target.value)}
                    >
                        <FormControlLabel
                            value="do_not_set"
                            control={<Radio />}
                            label={t("DONOTSETDATE")}
                        />
                        <FormControlLabel
                            value="resume_on"
                            control={<Radio />}
                            label={t("RESUMEON")}
                        />
                    </RadioGroup>
                </FormControl>

                <Controller
                    name="date"
                    control={control}
                    defaultValue=""
                    render={({ field }) => (
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DemoContainer components={["DatePicker", "DatePicker"]}>
                                <DatePicker
                                    {...field}
                                    className="w-full"
                                    disablePast
                                    format="DD-MM-YYYY"
                                    label={t("DATE")}
                                    disabled={watch("date_type") == 'do_not_set' ? true : false}
                                    slotProps={{
                                        textField: {
                                            error: errors?.date?.message || "",
                                            helperText: errors?.date?.message || "",
                                        },
                                    }}
                                />
                            </DemoContainer>
                        </LocalizationProvider>
                    )}
                />
            </div>
        </div>
    )
}

export default PauseContent