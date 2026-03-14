import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { Button, FormControl, FormControlLabel, Radio, RadioGroup, TextField, Tooltip, Typography } from "@mui/material";
import { Controller } from "react-hook-form";
import { bc_facebook_reg, bc_instagram_reg, bc_linkedin_reg, bc_twitter_reg, bc_x_reg, facebook_link_reg, instagram_link_reg, linkedin_link_reg, twitter_link_reg, x_link_reg } from 'src/utils/regex';
import { useState } from 'react';

function SocialMedia({ t, watch, setModalData, setShowDeleteModal, setValue, errors, control, getActionTwoRate, getActionThreeRate, }) {
    const [linkTwoError, setLinkTwoError] = useState(null)
    const [linkThreeError, setLinkThreeError] = useState(null)

    const handleKeyPress = (event) => {
        if (event.key === '-' || event.key === 'e' || event.key === 'E') {
            event.preventDefault();
        }
    };

    function handleActionTwoChange(value) {
        getActionTwoRate(value)
        setValue("action_two.qty", "")
        setValue("action_two.amount", "")
        setValue("action_two.link", "")
        setValue("action_two.customer_commission", "")
        setLinkTwoError("Please enter link.")
        setValue("link_two_error", true)
    }

    function handleActionThreeChange(value) {
        getActionThreeRate(value)
        setValue("action_three.qty", "")
        setValue("action_three.amount", "")
        setValue("action_three.link", "")
        setValue("action_three.customer_commission", "")
        setLinkThreeError("Please enter link.")
        setValue("link_three_error", true)
    }

    function handleReset(type) {
        setValue(`action_${type}.type`, '')
        setValue(`action_${type}.qty`, "")
        setValue(`action_${type}.amount`, "")
        setValue(`action_${type}.link`, "")
        setValue(`action_${type}.link_two`, "")
        setValue(`action_${type}.customer_commission`, "")
        setValue(`link_${type}_error`, false)
    }

    function handleLinkTwoChange(value) {
        const type = watch("action_two.type")

        if (!value) {
            setLinkTwoError("Please enter link.")
            setValue("link_two_error", true)
        } else if (type == "follow_twitter") {
            if (
                (value?.substring(0, twitter_link_reg?.length) != twitter_link_reg)
                &&
                value?.substring(0, x_link_reg?.length) != x_link_reg
            ) {
                setLinkTwoError("Invalid link.")
                setValue("link_two_error", true)
            } else if (
                (value?.toLowerCase()?.includes(bc_twitter_reg?.toLowerCase()))
                && 
                (value?.toLowerCase()?.includes(bc_x_reg?.toLowerCase()))
            ) {
                setLinkTwoError("This is a registered title. You can't use it.")
                setValue("link_two_error", true)
            } else {
                setLinkTwoError(null)
                setValue("link_two_error", false)
            }
        } else if (type == "linkedin") {
            if (value?.substring(0, linkedin_link_reg?.length) != linkedin_link_reg) {
                setLinkTwoError("Invalid link.")
                setValue("link_two_error", true)
            } else if (value?.toLowerCase()?.includes(bc_linkedin_reg?.toLowerCase())) {
                setLinkTwoError("This is a registered title. You can't use it.")
                setValue("link_two_error", true)
            } else {
                setLinkTwoError(null)
                setValue("link_two_error", false)
            }
        } else {
            setLinkTwoError(null)
            setValue("link_two_error", false)
        }
    }

    function handleLinkThreeChange(value) {
        const type = watch("action_three.type")

        if (!value) {
            setLinkThreeError("Please enter link.")
            setValue("link_three_error", true)
        } else if (type == 'follow_insta') {
            if (value?.substring(0, instagram_link_reg?.length) != instagram_link_reg) {
                setLinkThreeError("Invalid link.")
                setValue("link_three_error", true)
            } else if (value?.toLowerCase()?.includes(bc_instagram_reg?.toLowerCase())) {
                setLinkThreeError("This is a registered title. You can't use it.")
                setValue("link_three_error", true)
            } else {
                setLinkThreeError(null)
                setValue("link_three_error", false)
            }
        } else if (type == 'follow_fb') {
            if (value?.substring(0, facebook_link_reg?.length) != facebook_link_reg) {
                setLinkThreeError("Invalid link.")
                setValue("link_three_error", true)
            } else if (value?.toLowerCase()?.includes(bc_facebook_reg?.toLowerCase())) {
                setLinkThreeError("This is a registered title. You can't use it.")
                setValue("link_three_error", true)
            } else {
                setLinkThreeError(null)
                setValue("link_three_error", false)
            }
        } else {
            setLinkThreeError(null)
            setValue("link_three_error", false)
        }
    }

    return (
        <div className="mt-10">
            <div className="font-600 text-18 flex items-center gap-5">
                {t("FOLLOWONSOCIAL")}
                <Tooltip title={t("FOLLOWONSOCIALMSG")}>
                    <InfoOutlinedIcon className="cursor-pointer" />
                </Tooltip>
            </div>
            <div className="font-semibold my-6">{t("CHOOSETWOACTION")}</div>
            <div className=" gap-4 mt-10">
                <FormControl className="flex  " style={{ flexDirection: "inherit" }}>
                    <RadioGroup
                        aria-labelledby="demo-radio-buttons-group-label"
                        name="radio-buttons-group"
                        className="grid grid-cols-2 w-3/4"
                        onChange={(e) => handleActionTwoChange(e.target.value)}
                        value={watch("action_two.type") !== undefined ? watch("action_two.type") : ""}
                    >
                        <FormControlLabel
                            value="follow_twitter"
                            control={<Radio />}
                            label={
                                <div className="flex items-center gap-2">
                                    <img src="assets/images/social/twitter.png" />
                                    <Typography className="ps-4">X</Typography>
                                </div>
                            }
                        />
                        <FormControlLabel
                            value="linkedin"
                            control={<Radio />}
                            label={
                                <div className="flex items-center gap-2">
                                    <img src="assets/images/social/linkedin.png" />
                                    <Typography className="ps-4">{t("LINKEDIN")}</Typography>
                                </div>
                            }
                        />
                    </RadioGroup>
                    <div className="text-sm font-300 text-primary cursor-pointer my-16  primary-color mx-3 rounded-md flex items-center p-2 px-4 h-fit" onClick={() => handleReset("two")}>{t("RESET")}</div>
                </FormControl>

                <FormControl className="flex " style={{ flexDirection: "inherit" }}>
                    <RadioGroup
                        className="grid grid-cols-2 w-3/4"
                        onChange={(e) => handleActionThreeChange(e.target.value)}
                        value={watch("action_three.type") !== undefined ? watch("action_three.type") : ""}
                    >
                        <FormControlLabel
                            value="follow_fb"
                            control={<Radio />}
                            label={
                                <div className="flex items-center gap-2">
                                    <img src="assets/images/social/facebook.png" />
                                    <Typography className="ps-4">{t("FACEBOOK")}</Typography>
                                </div>
                            }
                        />
                        <FormControlLabel
                            value="follow_insta"
                            control={<Radio />}
                            label={
                                <div className="flex items-center gap-2">
                                    <img src="assets/images/social/instagram.png" />
                                    <Typography className="ps-4">{t("INSTAGRAM")}</Typography>
                                </div>
                            }
                        />
                    </RadioGroup>
                    <div
                        onClick={() => handleReset("three")}
                        className="text-sm font-300 text-primary cursor-pointer my-16  primary-color mx-3 rounded-md flex items-center p-2 px-4 h-fit"
                    >
                        {t("RESET")}
                    </div>
                </FormControl>
            </div>

            {/* action two --> */}
            {watch("action_two.type") && (
                <div className="mt-10">
                    <div className="flex items-center justify-between">
                        <div className="font-medium mb-4">
                            {watch("action_two.type").includes('follow_twitter') ? t("FOLLOWTWITTER") : t("FOLLOWLINKEDIN")} {t("RATE")} : ₹ {watch("action_two.rate") || 0}
                        </div>
                        {watch("action_two.primary_key") && (
                            <div>
                                <Button
                                    variant="contained"
                                    color="secondary"
                                    onClick={() => {
                                        setModalData({
                                            data: watch("action_two"),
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
                            name="action_two.qty"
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
                                            parseFloat(e.target.value) * watch("action_two.rate") ||
                                            0;
                                        setValue("action_two.amount", newAmount);
                                    }}
                                    error={errors?.action_two?.qty || ""}
                                    helperText={errors?.action_two?.qty?.message || ""}
                                />
                            )}
                        />

                        <Controller
                            name="action_two.rate"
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
                                        setValue("action_two.customer_commission", 0);
                                        setValue("action_two.admin_fee", 0);
                                        const total_amount =
                                            Number(e.target.value) *
                                            Number(watch("action_two.qty"));
                                        setValue("action_two.amount", total_amount);
                                    }}
                                    value={value}
                                    error={errors?.action_two?.rate || ""}
                                    helperText={errors?.action_two?.rate?.message || ""}
                                />
                            )}
                        />

                        <Controller
                            name="action_two.customer_commission"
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
                                        if (Number(e.target.value) > Number(watch("action_two.rate"))) {
                                            setValue("action_two.customer_commission", watch("action_two.rate"))
                                            setValue("action_two.admin_fee", 0)
                                        } else {
                                            const admin_fee = watch("action_two.rate") - e.target.value
                                            setValue("action_two.admin_fee", admin_fee);
                                        }
                                    }}
                                    error={errors?.action_two?.customer_commission || ""}
                                    helperText={
                                        errors?.action_two?.customer_commission?.message || ""
                                    }
                                />
                            )}
                        />

                        <Controller
                            name="action_two.admin_fee"
                            defaultValue=""
                            control={control}
                            render={({ field: { value } }) => (
                                <TextField
                                    className="mx-4 mt-8 mb-16"
                                    label={t("ADMINFEE")}
                                    InputProps={{
                                        onKeyPress: handleKeyPress,
                                    }}
                                    type="number"
                                    variant="outlined"
                                    disabled
                                    value={value}
                                    error={errors?.action_two?.admin_fee || ""}
                                    helperText={errors?.action_two?.admin_fee?.message || ""}
                                />
                            )}
                        />

                        <Controller
                            name="action_two.amount"
                            defaultValue=""
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    className="mx-4 mt-8 mb-16"
                                    label={t("AMOUNT")}
                                    type="number"
                                    InputProps={{
                                        onKeyPress: handleKeyPress,
                                    }}
                                    variant="outlined"
                                    disabled
                                    error={errors?.action_two?.amount || ""}
                                    helperText={errors?.action_two?.amount?.message || ""}
                                />
                            )}
                        />

                        <Controller
                            name="action_two.link"
                            defaultValue=""
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    onChange={(e) => {
                                        field.onChange(e)
                                        handleLinkTwoChange(e.target.value)
                                    }}
                                    className="mx-4 mt-8 mb-16"
                                    label={watch("action_two.type") == "follow_twitter" ? "https://twitter.com/" : "https://in.linkedin.com/in/profilePage"}
                                    type="text"
                                    variant="outlined"
                                    error={Boolean(linkTwoError)}
                                    helperText={linkTwoError}
                                />
                            )}
                        />
                    </div>
                </div>
            )}

            {/* action three --> */}
            {watch("action_three.type") && (
                <div className="mt-10">
                    <div className="flex items-center justify-between">
                        <div className="font-medium mb-4">
                            {watch("action_three.type").includes('follow_fb') ? t("FOLLOWFACEBOOK") : t("FOLLOWINSTAGRAM")} {t("RATE")} : ₹ {watch("action_three.rate") || 0}
                        </div>
                        {watch("action_three.primary_key") && (
                            <div>
                                <Button
                                    variant="contained"
                                    color="secondary"
                                    onClick={() => {
                                        setModalData({
                                            data: watch("action_three"),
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
                            name="action_three.qty"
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
                                            parseFloat(e.target.value) *
                                            watch("action_three.rate") || 0;
                                        setValue("action_three.amount", newAmount);
                                    }}
                                    error={errors?.action_three?.qty || ""}
                                    helperText={errors?.action_three?.qty?.message || ""}
                                />
                            )}
                        />

                        <Controller
                            name="action_three.rate"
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
                                        setValue("action_three.customer_commission", 0);
                                        setValue("action_three.admin_fee", 0);
                                        const total_amount =
                                            Number(e.target.value) *
                                            Number(watch("action_three.qty"));
                                        setValue("action_three.amount", total_amount);
                                    }}
                                    value={value}
                                    error={errors?.action_three?.rate || ""}
                                    helperText={errors?.action_three?.rate?.message || ""}
                                />
                            )}
                        />

                        <Controller
                            name="action_three.customer_commission"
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
                                        if (Number(e.target.value) > Number(watch("action_three.rate"))) {
                                            setValue("action_three.customer_commission", watch("action_three.rate"))
                                            setValue("action_three.admin_fee", 0)
                                        } else {
                                            const admin_fee = watch("action_three.rate") - e.target.value
                                            setValue("action_three.admin_fee", admin_fee);
                                        }
                                    }}
                                    error={errors?.action_three?.customer_commission || ""}
                                    helperText={
                                        errors?.action_three?.customer_commission?.message || ""
                                    }
                                />
                            )}
                        />

                        <Controller
                            name="action_three.admin_fee"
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
                                    error={errors?.action_three?.admin_fee || ""}
                                    helperText={errors?.action_three?.admin_fee?.message || ""}
                                />
                            )}
                        />

                        <Controller
                            name="action_three.amount"
                            defaultValue=""
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    className="mx-4 mt-8 mb-16"
                                    label={t("AMOUNT")}
                                    InputProps={{
                                        onKeyPress: handleKeyPress,
                                    }}
                                    type="number"
                                    variant="outlined"
                                    disabled
                                    error={errors?.action_three?.amount || ""}
                                    helperText={errors?.action_three?.amount?.message || ""}
                                />
                            )}
                        />

                        <Controller
                            name="action_three.link"
                            defaultValue=""
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    onChange={(e) => {
                                        field.onChange(e)
                                        handleLinkThreeChange(e.target.value)
                                    }}
                                    className="mx-4 mt-8 mb-16"
                                    label={watch("action_three.type") == "follow_fb" ? "https://www.facebook.com/" : "https://www.instagram.com/"}
                                    type="text"
                                    variant="outlined"
                                    error={Boolean(linkThreeError)}
                                    helperText={linkThreeError}
                                />
                            )}
                        />
                    </div>
                </div>
            )}
        </div>
    )
}

export default SocialMedia