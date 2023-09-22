import { Button, TextField, Tooltip } from "@mui/material";
import { Controller } from "react-hook-form";
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

function PrepaidAddons({ watch, setModalData, setShowDeleteModal, setValue, errors, control }) {
    return (
        <div className="mt-10">
            <div className="flex justify-between">
                <div className="font-semibold">Prepaid Addon</div>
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
                            Clear
                        </Button>
                    </div>
                )}
            </div>
            <div className="text-sm flex items-center gap-5 mt-2">
                Set Share Target
                <Tooltip>
                    <InfoOutlinedIcon />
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
                            label="Quantity"
                            autoFocus
                            type="number"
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
                            label="Rate"
                            autoFocus
                            type="number"
                            variant="outlined"
                            onChange={(e) => {
                                onChange(e.target.value);
                                setValue("share_ad.customer_commission", 0);
                                setValue("share_ad.agent_fee", 0);
                                setValue("share_ad.admin_fee", 0);
                                const total_amount =
                                    Number(e.target.value) * Number(watch("share_ad.qty"));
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
                            label="Customer Commission"
                            autoFocus
                            type="number"
                            variant="outlined"
                            value={value}
                            onChange={(e) => {
                                onChange(e.target.value);
                                setValue("share_ad.agent_fee", 0);
                                setValue("share_ad.admin_fee", 0);
                            }}
                            error={errors?.share_ad?.customer_commission || ""}
                            helperText={
                                errors?.share_ad?.customer_commission?.message || ""
                            }
                        />
                    )}
                />

                <Controller
                    name="share_ad.agent_fee"
                    defaultValue=""
                    control={control}
                    render={({ field: { onChange, value } }) => (
                        <TextField
                            className="mx-4 mt-8 mb-16"
                            label="Agent Fee"
                            autoFocus
                            type="number"
                            variant="outlined"
                            value={value}
                            onChange={(e) => {
                                onChange(e.target.value);
                                const admin_fee =
                                    Number(watch("share_ad.rate")) -
                                    Number(watch("share_ad.customer_commission")) -
                                    Number(e.target.value);
                                setValue("share_ad.admin_fee", admin_fee);
                            }}
                            error={errors?.share_ad?.agent_fee || ""}
                            helperText={errors?.share_ad?.agent_fee?.message || ""}
                        />
                    )}
                />

                <Controller
                    name="share_ad.admin_fee"
                    defaultValue=""
                    control={control}
                    render={({ field: { value } }) => (
                        <TextField
                            className="mx-4 mt-8 mb-16"
                            label="Admin Fee"
                            autoFocus
                            type="number"
                            variant="outlined"
                            disabled
                            value={value}
                            error={errors?.share_ad?.admin_fee || ""}
                            helperText={errors?.share_ad?.admin_fee?.message || ""}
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
                            label="Amount"
                            autoFocus
                            type="number"
                            variant="outlined"
                            disabled
                            value={value}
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