import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { Button, TextField, Tooltip } from "@mui/material";
import dayjs from 'dayjs';
import { Controller } from "react-hook-form";

function PostpaidAddons({ t, watch, setModalData, setShowDeleteModal, setValue, errors, control }) {

    const handleKeyPress = (event) => {
        if (event.key === '-' || event.key === 'e' || event.key === 'E') {
            event.preventDefault();
        }
    };

    return (
        <div className="mt-10">
            <div className="flex justify-between">
                <div className="font-600 text-18 flex items-center gap-5">{t("POSTPAIDADDON")}</div>
                {watch("view_ad.primary_key") && (
                    <div>
                        <Button
                            variant="contained"
                            color="secondary"
                            onClick={() => {
                                setModalData({ data: watch("view_ad"), type: "add-on" });
                                setShowDeleteModal(true);
                            }}
                        >
                            {t("Clear")}
                        </Button>
                    </div>
                )}
            </div>
            <div className="text-sm flex items-center gap-5 mt-2">
                {t("SETVIEWSTARGET")}
                <Tooltip title={t("SETVIEWSTARGETMSG")}>
                    <InfoOutlinedIcon className="cursor-pointer" />
                </Tooltip>
            </div>
            <div className="grid grid-cols-2">
                <Controller
                    name="view_ad.qty"
                    defaultValue=""
                    control={control}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            className="mx-4 mt-8 mb-16"
                            label={t("QUANTITY")}
                            type="number"
                            variant="outlined"
                            InputProps={{
                                inputProps: {
                                    min: 0,
                                    inputMode: 'numeric',
                                },
                                onKeyPress: handleKeyPress,
                            }}
                            onChange={(e) => {
                                field.onChange(e);
                                const newAmount =
                                    parseFloat(e.target.value) *
                                    parseFloat(watch("view_ad.rate")) || 0;
                                setValue("view_ad.amount", newAmount || 0);
                                setValue("postpaid_budget", newAmount || 0)
                            }}
                            error={errors?.view_ad?.qty || ""}
                            helperText={errors?.view_ad?.qty?.message || ""}
                        />
                    )}
                />

                <Controller
                    name="view_ad.rate"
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
                            value={value}
                            onChange={(e) => {
                                onChange(e.target.value);
                                setValue("view_ad.customer_commission", '');
                                setValue("view_ad.admin_fee", '');
                                const total_amount =
                                    Number(e.target.value) * Number(watch("view_ad.qty"));
                                setValue("view_ad.amount", total_amount);
                                setValue("postpaid_budget", total_amount)
                                const total_budget = (parseFloat(watch("reduced_users") || watch("viewers")) * parseFloat(watch("commission"))) + (parseFloat(watch("action_two.amount")) || 0) + (parseFloat(watch("action_three.amount")) || 0) + (parseFloat(watch("action_one.amount")) || 0) + (parseFloat(watch("share_ad.amount")) || 0) + total_amount;
                                setValue("total_budget", total_budget);
                            }}
                            error={errors?.view_ad?.rate || ""}
                            helperText={errors?.view_ad?.rate?.message || ""}
                        />
                    )}
                />

                <Controller
                    name="view_ad.customer_commission"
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
                                if (parseFloat(e.target.value) > parseFloat(watch("view_ad.rate"))) {
                                    setValue("view_ad.customer_commission", watch("view_ad.rate"))
                                    setValue("view_ad.admin_fee", 0);
                                } else {
                                    const admin_fee = watch("view_ad.rate") - e.target.value
                                    setValue("view_ad.admin_fee", admin_fee);
                                }
                            }}
                            error={errors?.view_ad?.customer_commission || ""}
                            helperText={errors?.view_ad?.customer_commission?.message || ""}
                        />
                    )}
                />

                <Controller
                    name="view_ad.admin_fee"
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
                            error={errors?.view_ad?.admin_fee || ""}
                            helperText={errors?.view_ad?.admin_fee?.message || ""}
                        />
                    )}
                />

                <Controller
                    name="view_ad.amount"
                    defaultValue=""
                    control={control}
                    render={({ field: { value } }) => (
                        <TextField
                            className="mx-4 mt-8 mb-16"
                            label={t("AMOUNT")}
                            type="number"
                            InputProps={{
                                onKeyPress: handleKeyPress,
                            }}
                            variant="outlined"
                            disabled
                            value={value}
                            error={errors?.view_ad?.amount || ""}
                            helperText={errors?.view_ad?.amount?.message || ""}
                        />
                    )}
                />
            </div>
        </div>
    )
}

export default PostpaidAddons