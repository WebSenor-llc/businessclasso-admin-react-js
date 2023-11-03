import {
    Checkbox,
    FormControl,
    FormControlLabel,
    FormGroup,
    Radio,
    RadioGroup,
    TextField,
} from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import dayjs from "dayjs";
import React from "react";
import { Controller } from "react-hook-form";
import PollQuestions from "../../flash-ad/steps/PollQuestions";

function RepeatAds({ control, errors, setValue, watch }) {
    const handleKeyPress = (event) => {
        if (event.key === '-' || event.key === 'e' || event.key === 'E') {
          event.preventDefault();
        }
      };
    
    
    return (
        <React.Fragment>
            <div className="mt-5 flex gap-10 items-center">
                <Controller
                    name="isVote"
                    defaultValue=""
                    control={control}
                    render={({ field }) => (
                        <FormGroup {...field}>
                            <FormControlLabel
                                control={
                                    <Checkbox
                                        checked={watch("isVote") ? true : false}
                                        onChange={(e) =>
                                            setValue("isVote", e.target.checked ? true : false)
                                        }
                                    />
                                }
                                label={"Enable for Vote"}
                            />
                        </FormGroup>
                    )}
                />

                <div className="font-semibold">Viewers : {watch('viewers')} </div>
            </div>

            {watch("isVote") && (
                <div className="mt-5">
                    <PollQuestions control={control} errors={errors} />
                </div>
            )}

            <div className="mt-5">
                <Controller
                    name="showEarnCommission"
                    defaultValue=""
                    control={control}
                    render={({ field }) => (
                        <FormGroup {...field}>
                            <FormControlLabel
                                control={
                                    <Checkbox
                                        checked={watch("showEarnCommission") ? true : false}
                                        onChange={(e) =>
                                            setValue(
                                                "showEarnCommission",
                                                e.target.checked ? true : false
                                            )
                                        }
                                    />
                                }
                                label={"Enable Users to View & Earn commission multiple times."}
                            />
                        </FormGroup>
                    )}
                />
            </div>
            {watch("showEarnCommission") && (
                <div className="mt-5 grid lg:grid-cols-2">
                    <Controller
                        name="view_limit"
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                className="mx-4 mt-8 mb-16"
                                label="View Limit"
                                type="number"
                                InputProps={{
                                    inputProps: {
                                        min: 0,
                                        inputMode: 'numeric',
                                    },
                                    onKeyPress: handleKeyPress,
                                }}
                                variant="outlined"
                                error={errors?.view_limit || ""}
                                helperText={errors?.view_limit?.message || ""}
                            />
                        )}
                    />
                </div>
            )}

            <div className="mt-5 grid lg:grid-cols-2">
                <Controller
                    name="start_date"
                    control={control}
                    defaultValue={dayjs() || ""}
                    render={({ field }) => (
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DemoContainer components={["DatePicker", "DatePicker"]}>
                                <DatePicker
                                    className="w-full"
                                    {...field}
                                    format="YYYY-MM-DD"
                                    label="Start Date"
                                    slotProps={{
                                        textField: {
                                            helperText: errors?.start_date?.message || "",
                                            error: errors?.start_date?.message || "",
                                        },
                                    }}
                                />
                            </DemoContainer>
                        </LocalizationProvider>
                    )}
                />
            </div>

            <div className="mt-5 grid lg:grid-cols-2">
                <Controller
                    name="max_day_type"
                    defaultValue=""
                    control={control}
                    render={({ field }) => (
                        <FormControl>
                            <RadioGroup
                                {...field}
                                aria-labelledby="demo-radio-buttons-group-label"
                                name="radio-buttons-group"
                                onChange={(e) => {
                                    setValue("max_day_type", e.target.value)
                                    setValue("total_days", "")
                                    setValue("ads_view_per_day", "")
                                    setValue("end_date", "")
                                }}
                            >
                                <FormControlLabel
                                    value="input"
                                    control={<Radio />}
                                    label="Maximum number of View Per Day limit."
                                />
                                <FormControlLabel
                                    value="date"
                                    control={<Radio />}
                                    label="Want to schedule the end date of campaign?"
                                />
                            </RadioGroup>
                        </FormControl>
                    )}
                />
            </div>

            {watch("max_day_type") == "input" && (
                <div className="mt-5 grid lg:grid-cols-2">
                    <Controller
                        name="ads_view_per_day"
                        defaultValue=""
                        control={control}
                        render={({ field: { onChange, value } }) => (
                            <TextField
                                className="mx-4 mt-8 mb-16"
                                label="Maximum number of View Per Day limit"
                                type="number"
                                InputProps={{
                                    inputProps: {
                                        min: 0,
                                        inputMode: 'numeric',
                                    },
                                    onKeyPress: handleKeyPress,
                                }}
                                variant="outlined"
                                value={value}
                                onChange={(e) => {
                                    onChange(e.target.value)
                                    const total = parseInt(watch("viewers")) / parseInt(e.target.value)
                                    setValue("total_days", Math.round(total))
                                }}
                                error={errors?.ads_view_per_day || ""}
                                helperText={errors?.ads_view_per_day?.message || ""}
                            />
                        )}
                    />
                </div>
            )}

            {watch("max_day_type") == "date" && (
                <div className="mt-5 grid lg:grid-cols-2">
                    <Controller
                        name="end_date"
                        control={control}
                        defaultValue=""
                        render={({ field: { onChange, value } }) => (
                            <LocalizationProvider dateAdapter={AdapterDayjs}>
                                <DemoContainer components={["DatePicker", "DatePicker"]}>
                                    <DatePicker
                                        className="w-full"
                                        format="YYYY-MM-DD"
                                        label="End Date"
                                        disablePast
                                        value={value}
                                        onChange={(value) => {
                                            onChange(value)
                                            const difference = watch("end_date")?.diff(watch("start_date"), "day")
                                            const total_days = parseInt(watch("viewers")) / difference
                                            setValue("total_days", Math.round(total_days))
                                        }}
                                        slotProps={{
                                            textField: {
                                                helperText: errors?.end_date?.message || "",
                                                error: errors?.end_date?.message || "",
                                            },
                                        }}
                                    />
                                </DemoContainer>
                            </LocalizationProvider>
                        )}
                    />
                </div>
            )}

            <div className="mt-10 grid lg:grid-cols-2">
                <Controller
                    name="total_days"
                    control={control}
                    defaultValue=""
                    render={({ field }) => (
                        <TextField
                            {...field}
                            className="mx-4 mt-8 mb-16"
                            label={`Total ${watch("max_day_type") == 'input' ? " Days" : " View"}`}
                            type="number"
                            InputProps={{
                                inputProps: {
                                    min: 0,
                                    inputMode: 'numeric',
                                },
                                onKeyPress: handleKeyPress,
                            }}
                            variant="outlined"
                            disabled
                            error={errors?.total_days || ""}
                            helperText={errors?.total_days?.message || ""}
                        />
                    )}
                />
            </div>
        </React.Fragment>
    );
}

export default RepeatAds;
