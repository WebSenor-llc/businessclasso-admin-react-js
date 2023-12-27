import {
    Card,
    CardContent,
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
import React, { useEffect } from "react";
import { Controller } from "react-hook-form";
import PollQuestions from "../../flash-ad/steps/PollQuestions";
import moment from "moment";

function RepeatAds({ control, errors, setValue, watch }) {
    const handleKeyPress = (event) => {
        if (event.key === '-' || event.key === 'e' || event.key === 'E') {
            event.preventDefault();
        }
    };

    useEffect(() => {
        let banner_rate = watch('commission');
        let total_viewers = watch('viewers');
        let no_of_view = watch('view_limit');
        const start=dayjs(watch('start_date'),'DD-MM-YYYY');
        const end=dayjs(watch('end_date'),'DD-MM-YYYY')
        let end_day = watch('ads_view_per_day') ? watch('ads_view_per_day') : watch('end_date') ?end.diff(start, 'day')+2: 1
        let total_budget=Number(banner_rate)*Number(total_viewers)*Number(no_of_view)*Number(end_day)
       if( watch('end_date')){
        setValue("ads_view_per_day", end_day);
       }
       if(total_budget>0){
        setValue("total_budget", total_budget);
        setValue("user_budget",total_budget)}
     }, [watch('view_limit'), watch('ads_view_per_day'),watch('end_date')])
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

                                    <div className="grid gap-16 my-16 sm:grid-cols-2 grid-cols-1">
                                        <Controller
                                            name="ads_view_per_day"
                                            defaultValue=""
                                            className="w-full "
                                            disabled={watch('end_date')&&watch('ads_view_per_day')===""}
                                            control={control}
                                            render={({ field: { onChange, value } }) => (
                                                <TextField

                                                    className="mx-4 w-full mt-12 mb-14"
                                                    label="Number of days"
                                                    type="number"
                                                    disabled={watch('end_date')}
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
                                        {(
                                            <div className="mt-5">
                                                <Controller
                                                    name="end_date"
                                                    control={control}
                                                    disabled={watch('ads_view_per_day') !== ""&&(watch('end_date')===""||watch('end_date')===undefined||watch('end_date')===null) ? true : false}
                                                    defaultValue=""
                                                    render={({ field: { onChange, value } }) => (
                                                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                                                            <DemoContainer components={["DatePicker", "DatePicker"]}>
                                                                <DatePicker
                                                                    className="w-full"
                                                                    format="DD-MM-YYYY"
                                                                    label="End Date"
                                                                    disablePast
                                                                    disabled={watch('ads_view_per_day') !== "" &&(watch('end_date')===""||watch('end_date')===undefined||watch('end_date')===null)? true : false}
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
                                    </div>
                                    <div className="text-gray-500  text-sm">*Select either of 'Number of days' or 'End date'</div>
                                </div>
                            )
                        }
                    </CardContent>
                </Card>

                {/*      <div className="mt-5 ">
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
                                    setValue("total_days", 0)
                                    setValue("ads_view_per_day", "")
                                    setValue("end_date", "")
                                }}

                            >
                                <div className="grid sm:grid-cols-2 w-full">
                                    <FormControlLabel
                                        value="input"
                                        control={<Radio />}
                                        label="Maximum number of View Per Day limit."
                                    />
                                    <FormControlLabel
                                        value="date"
                                        control={<Radio />}
                                        label="Want to schedule the end date of campaign?"
                                    /></div>
                            </RadioGroup>
                        </FormControl>
                    )}
                />
            </div> */}

                {/*  <div className="grid sm:grid-cols-2 gap-16 grid-cols-1">
                {watch("max_day_type") == "input" && (
                    <div className="mt-5 ">
                        <Controller
                            name="ads_view_per_day"
                            defaultValue=""
                            className="w-full "
                            control={control}
                            render={({ field: { onChange, value } }) => (
                                <TextField

                                    className="mx-4 w-full mt-10 mb-16"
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

                <div className="mt-10 ">
                    <Controller
                        name="total_days"
                        control={control}
                        defaultValue=""
                        render={({ field }) => (
                            <TextField
                                {...field}
                                className="mx-4 w-full mt-8 mb-16"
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
            </div> */}
            </div>
        </React.Fragment>
    );
}

export default RepeatAds;
