import { Card, CardContent, Checkbox, FormControlLabel, FormGroup, TextField, Button } from "@mui/material";
import { DatePicker, TimePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import dayjs from "dayjs";
import React, { useEffect, useState } from "react";
import { Controller, useFieldArray } from "react-hook-form";
import PollQuestions from "../../flash-ad/steps/PollQuestions";
import apiService from "src/app/services/apiService/apiService";

function RepeatAds({t, control, errors, setValue, watch }) {
    const [isDeleting, setIsDeleting] = useState(false)
    const { fields, append, remove } = useFieldArray({ control, name: "ads_multi_view_time" })

    const handleKeyPress = (event) => {
        if (event.key === '-' || event.key === 'e' || event.key === 'E') {
            event.preventDefault();
        }
    };

    function handleAppend() {
        append({ primary_key: "", time: null })
    }

    function handleRemove(item, index) {
        if (item?.primary_key) {
            setIsDeleting(true)
            apiService.deleteMultiViewTime(item?.primary_key).then().then(res => {
                if (res?.code == 200) {
                    remove(index)
                }
            }).catch(error => console.log(error)).finally(() => setIsDeleting(false))
        } else {
            remove(index)
        }
    }

    function calculateNoOfDays(type) {
        const startDate = watch("start_date")
        const endDate = watch("end_date")
        const noOfDays = watch("ads_view_per_day")
        if (type == "end_date") {
            const diff = dayjs(endDate).diff(dayjs(startDate), "day") + 2;
            setValue("ads_view_per_day", diff);
        } else {
            const updated_end = dayjs(startDate).add(noOfDays - 1, 'day');
            setValue("end_date", updated_end);
        }
    }

    useEffect(() => {
        if (watch("showEarnCommission")) {
            const bannerRate = watch("commission")
            const viewers = watch("viewers")
            const reduced_users = watch("reduced_users")

            const noOfDays = watch("ads_view_per_day")
            const viewPerDay = fields?.length

            let total_budget = bannerRate * (reduced_users || viewers)
            let new_budget = total_budget
            if (noOfDays && viewPerDay) {
                new_budget = total_budget * noOfDays * viewPerDay
            }
            setValue("total_budget", new_budget)
        }
    }, [watch("showEarnCommission"), watch("ads_view_per_day"), fields?.length])

    return (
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
                            <PollQuestions t={t} control={control} errors={errors} />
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

                                    <div className="mt-5">
                                        <Controller
                                            name="end_date"
                                            control={control}
                                            defaultValue=""
                                            render={({ field: { onChange, value } }) => (
                                                <LocalizationProvider dateAdapter={AdapterDayjs}>
                                                    <DemoContainer components={["DatePicker", "DatePicker"]}>
                                                        <DatePicker
                                                            className="w-full"
                                                            format="DD-MM-YYYY"
                                                            label="End Date"
                                                            value={value}
                                                            onChange={(value) => {
                                                                onChange(value)
                                                                calculateNoOfDays("end_date")
                                                            }}
                                                            minDate={dayjs(watch("start_date"), "DD-MM-YYYY").add(1, "day")}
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
                                </div>

                                <div className="grid gap-16 mt-16 sm:grid-cols-2 grid-cols-1">
                                    <div>
                                        <div className="text-gray-600 text-sm">*Select either of 'Number of days' or 'End date'</div>
                                        <Controller
                                            name="ads_view_per_day"
                                            defaultValue=""
                                            className="w-full "
                                            control={control}
                                            render={({ field: { onChange, value } }) => (
                                                <TextField
                                                    className="mx-4 w-full mt-12 mb-14"
                                                    label="Number of days"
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
                                                        onChange(e)
                                                        if (e.target.value) {
                                                            calculateNoOfDays("no_of_days")
                                                        } else {
                                                            setValue("end_date", null)
                                                            setValue("ads_view_per_day", "")
                                                        }
                                                    }}
                                                    error={errors?.ads_view_per_day || ""}
                                                    helperText={errors?.ads_view_per_day?.message || ""}
                                                />
                                            )}
                                        />
                                    </div>
                                </div>

                                <div className="mt-10">
                                    <div className="text-gray-600 text-sm">
                                        * Add different time at which ads will be displayed to the users.
                                    </div>

                                    <div className="text-gray-800 font-medium mt-5">
                                        Number of Views Per User Per Day: {fields?.length}
                                    </div>

                                    {fields?.length > 0 && (
                                        <div className="grid gap-10 mb-10">
                                            {fields?.map((field, index) => (
                                                <div className="flex items-baseline gap-10" key={field?.id}>
                                                    <Controller
                                                        name={`ads_multi_view_time[${index}].time`}
                                                        control={control}
                                                        defaultValue=""
                                                        render={({ field }) => (
                                                            <LocalizationProvider dateAdapter={AdapterDayjs}>
                                                                <DemoContainer components={["TimePicker"]}>
                                                                    <TimePicker
                                                                        {...field}
                                                                        label="Select Time"
                                                                        ampm={false}
                                                                        slotProps={{
                                                                            textField: {
                                                                                error: Boolean(errors?.ads_multi_view_time?.[index]?.time?.message),
                                                                                helperText: errors?.ads_multi_view_time?.[index]?.time?.message
                                                                            }
                                                                        }}
                                                                    />
                                                                </DemoContainer>
                                                            </LocalizationProvider>
                                                        )}
                                                    />

                                                    {index != 0 && (
                                                        <Button
                                                            size="small"
                                                            variant="contained"
                                                            disabled={Boolean(isDeleting)}
                                                            style={{ backgroundColor: "#F96438" }}
                                                            onClick={() => handleRemove(field, index)}
                                                        >
                                                            {isDeleting ? "Please wait" : "Remove"}
                                                        </Button>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    <Button
                                        size="small"
                                        variant="contained"
                                        onClick={handleAppend}
                                    >
                                        + Add {fields?.length > 0 ? "more" : "Time"}
                                    </Button>
                                </div>
                            </div>
                        )}
                </CardContent>
            </Card>
        </div>
    );
}

export default RepeatAds;
