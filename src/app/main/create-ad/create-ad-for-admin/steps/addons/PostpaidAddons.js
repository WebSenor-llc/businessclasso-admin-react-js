import { Button, TextField, Tooltip } from "@mui/material";
import { Controller } from "react-hook-form";
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

function PostpaidAddons({ watch, setModalData, setShowDeleteModal, setValue, errors, control }) {
    return (
        <div className="mt-10">
            <div className="flex justify-between">
                <div className="font-semibold">Post Paid Addon</div>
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
                            Clear
                        </Button>
                    </div>
                )}
            </div>
            <div className="text-sm flex items-center gap-5 mt-2">
                Set Views Target
                <Tooltip>
                    <InfoOutlinedIcon />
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
                            label="Quantity"
                            autoFocus
                            type="number"
                            variant="outlined"
                            onChange={(e) => {
                                field.onChange(e);
                                const newAmount =
                                    parseFloat(e.target.value) *
                                    parseFloat(watch("view_ad.rate")) || 0;
                                setValue("view_ad.amount", newAmount);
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
                            label="Rate"
                            autoFocus
                            type="number"
                            variant="outlined"
                            value={value}
                            onChange={(e) => {
                                onChange(e.target.value);
                                setValue("view_ad.customer_commission", 0);
                                setValue("view_ad.agent_fee", 0);
                                setValue("view_ad.admin_fee", 0);
                                const total_amount =
                                    Number(e.target.value) * Number(watch("view_ad.qty"));
                                setValue("view_ad.amount", total_amount);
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
                            label="Customer Commission"
                            autoFocus
                            type="number"
                            variant="outlined"
                            value={value}
                            onChange={(e) => {
                                onChange(e.target.value);
                                setValue("view_ad.agent_fee", 0);
                                setValue("view_ad.admin_fee", 0);
                            }}
                            error={errors?.view_ad?.customer_commission || ""}
                            helperText={errors?.view_ad?.customer_commission?.message || ""}
                        />
                    )}
                />

                <Controller
                    name="view_ad.agent_fee"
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
                                    Number(watch("view_ad.rate")) -
                                    Number(watch("view_ad.customer_commission")) -
                                    Number(e.target.value);
                                setValue("view_ad.admin_fee", admin_fee);
                            }}
                            error={errors?.view_ad?.agent_fee || ""}
                            helperText={errors?.view_ad?.agent_fee?.message || ""}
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
                            label="Admin Fee"
                            autoFocus
                            type="number"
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
                            label="Amount"
                            autoFocus
                            type="number"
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