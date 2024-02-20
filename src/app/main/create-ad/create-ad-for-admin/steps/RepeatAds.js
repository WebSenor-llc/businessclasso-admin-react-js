import {
    Card,
    CardContent,
    Checkbox,
    FormControlLabel,
    FormGroup,
    TextField
} from "@mui/material";
import { DatePicker, TimePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import dayjs from "dayjs";
import moment from "moment";
import React, { useEffect } from "react";
import { Controller } from "react-hook-form";
import PollQuestions from "../../flash-ad/steps/PollQuestions";

function RepeatAds({ control, errors, setValue, watch }) {
    const old_budget = watch('total_budget');
    const handleKeyPress = (event) => {
        if (event.key === '-' || event.key === 'e' || event.key === 'E') {
            event.preventDefault();
        }
    };

    useEffect(() => {
        const start = dayjs(watch('start_date'), 'DD-MM-YYYY');
        if (watch('total_days')) {
            setValue('ads_view_per_day', watch("total_days"))
            setValue('end_date', moment(start).add(watch('total_days'), 'days').subtract(1, 'days'))
        }
    }, [])
    useEffect(() => {
        const day = watch("total_days");
        let banner_rate = watch('commission');
        let total_viewers = watch('viewers');
        let no_of_view = watch('view_limit') || 1;
        const start = dayjs(watch('start_date'), 'DD-MM-YYYY');
        const end = dayjs(watch('end_date'), 'DD-MM-YYYY')
        let end_day = watch('ads_view_per_day') ? watch('ads_view_per_day') : watch('end_date') ? end.diff(start, 'day') + 1 : 1;
        let total_budget = Number(banner_rate) * Number(watch("reduced_users") || watch("viewers")) * Number(no_of_view) * Number(end_day)
        if (watch('end_date')) {
            setValue("ads_view_per_day", end_day);
        }
        if (watch('end_date') || watch('ads_view_per_day')) {
            setValue("total_days", Number(end_day))
        } else {
            setValue('total_days', day)
        }
        if (total_budget > 0) {
            setValue("total_budget", total_budget);
            setValue("user_budget", total_budget)
        }
        if (watch('ads_view_per_day') === "" && no_of_view === "" && (end === "" || end === null)) {
            setValue('total_budget', old_budget);
        }
    }, [watch('view_limit'), watch('ads_view_per_day'), watch('end_date')])

    return (
        <React.Fragment>
            <div className="py-16 pb-28">

                <Card>
                    <CardContent>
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


                        </div>

                        {watch("isVote") && (
                            <div className="mt-5">
                                <PollQuestions control={control} errors={errors} />
                            </div>
                        )}
                    </CardContent>
                </Card>


                <Card className="mt-16">
                    <CardContent>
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
                                            label={"Enable Multi View"}
                                        />
                                    </FormGroup>
                                )}
                            />
                        </div>
                        {watch("showEarnCommission") &&
                            (
                                <div className="grid  grid-cols-1">
                                    <div className="grid grid-cols-2 gap-16">

                                        <div className="mt-5 ">
                                            <Controller
                                                name="view_limit"
                                                defaultValue=""
                                                control={control}
                                                render={({ field }) => (
                                                    <TextField
                                                        {...field}
                                                        onChange={(e) => {
                                                            field.onChange(e)
                                                            const multiTimeArr = new Array(Number(e.target.value)).fill("").map(() => ({
                                                                primary_key: "",
                                                                time: dayjs()
                                                            }));
                                                            setValue("ads_multi_view_time", multiTimeArr)
                                                        }}
                                                        className="mx-4 w-full mt-8 mb-16"
                                                        label="Number of Views Per User Per Day"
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

                                        <div className="mt-5 ">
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
                                                                format="DD-MM-YYYY"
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
                                    </div>

                                    <div className="grid gap-16 mt-16 sm:grid-cols-2 grid-cols-1">
                                        <Controller
                                            name="ads_view_per_day"
                                            defaultValue=""
                                            className="w-full "
                                            //  disabled={watch('end_date')&&watch('ads_view_per_day')===""}
                                            control={control}
                                            render={({ field: { onChange, value } }) => (
                                                <TextField

                                                    className="mx-4 w-full mt-12 mb-14"
                                                    label="Number of days"
                                                    type="number"
                                                    //  disabled={watch('end_date')}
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
                                                        const total = parseInt(watch("reduced_users") || watch("viewers")) / parseInt(e.target.value)
                                                        setValue("total_days", Math.round(total))
                                                    }}
                                                    error={errors?.ads_view_per_day || ""}
                                                    helperText={errors?.ads_view_per_day?.message || ""}
                                                />
                                            )}
                                        />
                                        {(
                                            <div className="mt-5">
                                                <Controller
                                                    name="end_date"
                                                    control={control}
                                                    //    disabled={watch('ads_view_per_day') !== ""&&(watch('end_date')===""||watch('end_date')===undefined||watch('end_date')===null) ? true : false}
                                                    defaultValue=""
                                                    render={({ field: { onChange, value } }) => (
                                                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                                                            <DemoContainer components={["DatePicker", "DatePicker"]}>
                                                                <DatePicker
                                                                    className="w-full"
                                                                    format="DD-MM-YYYY"
                                                                    label="End Date"
                                                                    disablePast
                                                                    //         disabled={watch('ads_view_per_day') !== "" &&(watch('end_date')===""||watch('end_date')===undefined||watch('end_date')===null)? true : false}
                                                                    value={value}
                                                                    onChange={(value) => {
                                                                        onChange(value)
                                                                        const difference = watch("end_date")?.diff(watch("start_date"), "day")
                                                                        const total_days = parseInt(watch("reduced_users") || watch("viewers")) / difference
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
                                    </div>
                                    <div className="text-gray-500 mt-5 text-sm">*Select either of 'Number of days' or 'End date'</div>

                                    {watch("view_limit") > 0 && (
                                        <div className="mt-10 flex gap-10 flex-wrap">
                                            {watch("ads_multi_view_time").map((_, index) => (
                                                <Controller
                                                    key={index}
                                                    name={`ads_multi_view_time[${index}][time]`}
                                                    control={control}
                                                    defaultValue=""
                                                    render={({ field: { onChange, value } }) => (
                                                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                                                            <DemoContainer components={["TimePicker"]}>
                                                                <TimePicker
                                                                    onChange={(e) => {
                                                                        onChange(e)
                                                                        setValue(`ads_multi_view_time[${index}][time]`, e)
                                                                    }}
                                                                    value={value || null}
                                                                    label="Select Time"
                                                                    ampm={false}
                                                                />
                                                            </DemoContainer>
                                                        </LocalizationProvider>
                                                    )}
                                                />
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )
                        }
                    </CardContent>
                </Card>
            </div>
        </React.Fragment>
    );
}

export default RepeatAds;
