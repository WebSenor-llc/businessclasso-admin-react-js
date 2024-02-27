import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import { Button, TextField, Tooltip } from "@mui/material";
import { Controller } from "react-hook-form";

function PrepaidAddons({ t, watch, setModalData, setShowDeleteModal, setValue, errors, control }) {
    
    const handleKeyPress = (event) => {
        if (event.key === '-' || event.key === 'e' || event.key === 'E') {
            event.preventDefault();
        }
    };

    return (
        <div className="mt-10">
            <div className="flex justify-between">
                <div className="font-600 text-18 flex items-center gap-5">{t("PREPAIDADDON")}</div>
                {watch("share_ad.primary_key") && (
                    <div>
                        <Button
                            variant="contained"
                            color="secondary"
                            onClick={() => {
                                setModalData({ data: watch("share_ad"), type: "add-on" });
                                setShowDeleteModal(true);
                            }}
                        >
                            {t("CLEAR")}
                        </Button>
                    </div>
                )}
            </div>
            <div className="text-sm flex items-center gap-5 mt-2">
                {t("SETSHARETARGET")}
                <Tooltip title={t("SETSHARETARGETMSG")}>
                    <InfoOutlinedIcon className="cursor-pointer" />
                </Tooltip>
            </div>
            <div className="grid grid-cols-2">
                <Controller
                    name="share_ad.qty"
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
                                    parseFloat(e.target.value) * watch("share_ad.rate") || 0;
                                setValue("share_ad.amount", newAmount);
                            }}
                            error={errors?.share_ad?.qty || ""}
                            helperText={errors?.share_ad?.qty?.message || ""}
                        />
                    )}
                />

                <Controller
                    name="share_ad.rate"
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
                                setValue("share_ad.customer_commission", '');
                                const total_amount =
                                    parseFloat(e.target.value) * parseFloat(watch("share_ad.qty"));
                                setValue("share_ad.amount", total_amount);
                            }}
                            value={value}
                            error={errors?.share_ad?.amount || ""}
                            helperText={errors?.share_ad?.amount?.message || ""}
                        />
                    )}
                />

                <Controller
                    name="share_ad.customer_commission"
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
                            }}
                            error={errors?.share_ad?.customer_commission || ""}
                            helperText={
                                errors?.share_ad?.customer_commission?.message || ""
                            }
                        />
                    )}
                />

                <Controller
                    name="share_ad.amount"
                    defaultValue=""
                    control={control}
                    render={({ field: { value } }) => (
                        <TextField
                            className="mx-4 mt-8 mb-16"
                            label={t("AMOUNT")}
                            InputProps={{
                                onKeyPress: handleKeyPress,
                            }}
                            type="number"
                            variant="outlined"
                            disabled
                            value={parseFloat(value)?.toFixed(2)}
                            error={errors?.share_ad?.amount || ""}
                            helperText={errors?.share_ad?.amount?.message || ""}
                        />
                    )}
                />
            </div>
        </div>
    )
}

export default PrepaidAddons