import { FormControl, FormControlLabel, Radio, RadioGroup, Typography } from "@mui/material"
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers"
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs"
import { DemoContainer } from "@mui/x-date-pickers/internals/demo"
import { Controller } from "react-hook-form"

function PauseContent({ control, errors, setValue, watch }) {
    return (
        <div>
            <Typography className="mb-20">
                Your ads will immediately stop showing to users. When should it be resumed?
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
                            value="resume_on"
                            control={<Radio />}
                            label="Resume on"
                        />
                        <FormControlLabel
                            value="do_not_set"
                            control={<Radio />}
                            label="Do not set a date to resume"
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
                                    format="YYYY-MM-DD"
                                    label="Date"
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