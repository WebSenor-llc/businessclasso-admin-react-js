import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { Button, FormControl, FormControlLabel, Radio, RadioGroup, TextField, Tooltip } from "@mui/material";
import dayjs from 'dayjs';
import { Controller } from "react-hook-form";
import { useState } from 'react';
import { android_link_reg, valid_link, youtube_link_reg } from 'src/utils/regex';

function AdditionalTarget({ t, watch, setModalData, setShowDeleteModal, setValue, errors, control, getActionOneRate, }) {
    const [linkError, setLinkError] = useState(null)

    const handleKeyPress = (event) => {
        if (event.key === '-' || event.key === 'e' || event.key === 'E') {
            event.preventDefault();
        }
    };

    function handleChange(value) {
        getActionOneRate(value)
        setValue("action_one.qty", "")
        setValue("action_one.amount", "")
        setValue("action_one.link", "")
        setValue("action_one.link_two", "")
        setValue("action_one.customer_commission", "")
        setLinkError(null)
        setValue("link_one_error", false)
    }

    function handleReset() {
        setValue("action_one.type", '')
        setValue("action_one.qty", "")
        setValue("action_one.amount", "")
        setValue("action_one.link", "")
        setValue("action_one.link_two", "")
        setValue("action_one.customer_commission", "")
        setLinkError(null)
        setValue("link_one_error", false)
    }

    function handleLinkChange(value) {
        const type = watch("action_one.type")
        if (!value) {
            setLinkError(null)
            setValue("link_one_error", false)
        } else if (type == 'install_app' && !android_link_reg.test(value)) {
            setLinkError("Invalid link.")
            setValue("link_one_error", true)
        } else if (type == "visit_website" || type == "buy_now") {
            if (!valid_link.test(value)) {
                setLinkError("Please enter valid link.")
                setValue("link_one_error", true)
            } else if (value?.toLowerCase()?.includes("www.businessclasso.com")) {
                setLinkError("This is a registered title. You can't use it.")
                setValue("link_one_error", true)
            } else {
                setLinkError(null)
                setValue("link_one_error", false)
            }
        } else if (type == 'subscribe' && !youtube_link_reg.test(value)) {
            setLinkError("Invalid link.")
            setValue("link_one_error", true)
        } else {
            setLinkError(null)
            setValue("link_one_error", false)
        }
    }

    return (
        <div className="mt-10">
            <div className="font-600 text-18 flex items-center gap-5">
                {t("ADDITIONALTARGET")}
                <Tooltip title={t("ADDITIONALTARGETMSG")}>
                    <InfoOutlinedIcon className="cursor-pointer" />
                </Tooltip>
                <div className="text-sm font-300 text-primary cursor-pointer my-2  primary-color mx-3 rounded-md flex items-center p-2 px-4" onClick={handleReset}>{t("RESET")}</div>
            </div>
            <div className="font-semibold py-6"> {t("CHOOSEONEACTION")} </div>
            <div className=" mt-10">
                <FormControl className="w-full">
                    <RadioGroup
                        aria-labelledby="demo-radio-buttons-group-label"
                        name="radio-buttons-group"
                        className="grid grid-cols-2"
                        onChange={(e) => handleChange(e.target.value)}
                        value={watch("action_one.type")}
                    >
                        <FormControlLabel
                            value="install_app"
                            control={<Radio />}
                            label={t("INSTALLAPP")}
                        />
                        <FormControlLabel
                            value="subscribe"
                            control={<Radio />}
                            label={t("SUBSCRIBETOYOUTUBE")}
                        />
                        <FormControlLabel
                            value="visit_website"
                            control={<Radio />}
                            label={t("VISITWEBSITE")}
                        />

                        <FormControlLabel
                            value="buy_now"
                            control={<Radio />}
                            label={t("BUYNOW")}
                        />
                    </RadioGroup>
                </FormControl>
            </div>

            {watch("action_one.type") && (
                <div className="mt-5">
                    <div className="flex items-center justify-between">
                        <div className="font-medium mb-4">
                        {t("SHARERATE")} : ₹ {watch("action_one.rate") || 0}
                        </div>
                        {watch("action_one.primary_key") && (
                            <div>
                                <Button
                                    variant="contained"
                                    color="secondary"
                                    onClick={() => {
                                        setModalData({
                                            data: watch("action_one"),
                                            type: "add-on",
                                        });
                                        setShowDeleteModal(true);
                                    }}
                                >
                                    {t("CLEAR")}
                                </Button>
                            </div>
                        )}
                    </div>
                    <div className="grid lg:grid-cols-2 gap-10">
                        <Controller
                            name="action_one.qty"
                            defaultValue=""
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    className="mx-4 mt-8 mb-16"
                                    label={t("QUANTITY")}
                                    type="number"
                                    InputProps={{
                                        inputProps: {
                                            min: 0,
                                            inputMode: 'numeric',
                                        },
                                        onKeyPress: handleKeyPress,
                                    }}
                                    variant="outlined"
                                    onChange={(e) => {
                                        field.onChange(e);
                                        const newAmount =
                                            parseFloat(e.target.value) * watch("action_one.rate") ||
                                            0;
                                        setValue("action_one.amount", newAmount);
                                    }}
                                    error={errors?.action_one?.qty || ""}
                                    helperText={errors?.action_one?.qty?.message || ""}
                                />
                            )}
                        />

                        <Controller
                            name="action_one.rate"
                            defaultValue=""
                            control={control}
                            render={({ field: { onChange, value } }) => (
                                <TextField
                                    className="mx-4 mt-8 mb-16"
                                    label={t("RATE")}
                                    type="number"
                                    InputProps={{
                                        onKeyPress: handleKeyPress,
                                    }}
                                    variant="outlined"
                                    onChange={(e) => {
                                        onChange(e.target.value);
                                        setValue("action_one.customer_commission", 0);
                                        setValue("action_one.admin_fee", 0);
                                        const total_amount =
                                            Number(e.target.value) *
                                            Number(watch("action_one.qty"));
                                        setValue("action_one.amount", total_amount);
                                    }}
                                    value={value}
                                    error={errors?.action_one?.rate || ""}
                                    helperText={errors?.action_one?.rate?.message || ""}
                                />
                            )}
                        />

                        <Controller
                            name="action_one.customer_commission"
                            defaultValue=""
                            control={control}
                            render={({ field: { onChange, value } }) => (
                                <TextField
                                    className="mx-4 mt-8 mb-16"
                                    label={t("CUSTOMERCOMMISSION")}
                                    type="number"
                                    InputProps={{
                                        onKeyPress: handleKeyPress,
                                    }}
                                    variant="outlined"
                                    value={value}
                                    onChange={(e) => {
                                        onChange(e.target.value);
                                        if (Number(e.target.value) > Number(watch("action_one.rate"))) {
                                            setValue("action_one.customer_commission", watch("action_one.rate"))
                                            setValue("action_one.admin_fee", 0);
                                        } else {
                                            const admin_fee = watch("action_one.rate") - e.target.value
                                            setValue("action_one.admin_fee", admin_fee)
                                        }
                                    }}
                                    error={errors?.action_one?.customer_commission || ""}
                                    helperText={
                                        errors?.action_one?.customer_commission?.message || ""
                                    }
                                />
                            )}
                        />

                        <Controller
                            name="action_one.admin_fee"
                            defaultValue=""
                            control={control}
                            render={({ field: { value } }) => (
                                <TextField
                                    className="mx-4 mt-8 mb-16"
                                    label={t("ADMINFEE")}
                                    type="number"
                                    InputProps={{
                                        onKeyPress: handleKeyPress,
                                    }}
                                    variant="outlined"
                                    disabled
                                    value={value}
                                    error={errors?.action_one?.admin_fee || ""}
                                    helperText={errors?.action_one?.admin_fee?.message || ""}
                                />
                            )}
                        />

                        <Controller
                            name="action_one.amount"
                            defaultValue=""
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    className="mx-4 mt-8 mb-16"
                                    label={t("AMOUNT")}
                                    type="number"
                                    variant="outlined"
                                    InputProps={{
                                        onKeyPress: handleKeyPress,
                                    }}
                                    disabled
                                    error={errors?.action_one?.amount || ""}
                                    helperText={errors?.action_one?.amount?.message || ""}
                                />
                            )}
                        />
                        <Controller
                            name="action_one.link"
                            defaultValue=""
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    onChange={(e) => {
                                        field.onChange(e)
                                        handleLinkChange(e.target.value)
                                    }}
                                    className="mx-4 mt-8 mb-16"
                                    label={
                                        watch("action_one.type") === "install_app"
                                            ? t("ADDANDROIDLINK")
                                            : watch("action_one.type") === "subscribe"
                                                ? "https://www.youtube.com/....."
                                                : t("ADDLINK")
                                    }
                                    type="text"
                                    variant="outlined"
                                    error={Boolean(linkError)}
                                    helperText={linkError || ""}
                                />
                            )}
                        />
                        {watch("action_one.type") && watch("action_one.type") === "install_app" && <Controller
                            name="action_one.link_two"
                            defaultValue=""
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    className="mx-4 mt-8 mb-16"
                                    label={t("ADDIOSLINK")}
                                    type="text"
                                    variant="outlined"
                                    error={errors?.action_one?.link_two || ""}
                                    helperText={errors?.action_one?.link_two?.message || ""}
                                />
                            )}
                        />}
                    </div>
                </div>
            )}
        </div>
    )

}

export default AdditionalTarget