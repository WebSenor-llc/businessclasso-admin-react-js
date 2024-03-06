import { Typography, TextField, Box, InputAdornment } from "@mui/material"
import { Controller } from "react-hook-form"

function Summary({ t, purchase_id, watch, user, errors, control, setValue, setSelectedPayment, clearErrors }) {
    return (
        <div className="mt-20 w-full">
            <div className="flex justify-end">
                <Box className="p-[30px] w-[50%] rounded-md bg-[aliceblue]">
                    <div className="flex items-center justify-between gap-10">
                        <Typography className="font-semibold">
                            {t("TOTALAMOUNT")}
                        </Typography>
                        <Typography className="font-medium">
                            {user?.data?.selected_store?.currency_data?.symbol} {(parseFloat(watch("total")))?.toFixed(2)}
                        </Typography>
                    </div>
                    <div className="flex items-center justify-between gap-10 mt-10">
                        <Typography className="font-semibold">
                            {t("PAIDAMOUNT")} {purchase_id ? "" : " (editable)"} 
                        </Typography>
                        <Controller
                            name="purchase_paid"
                            defaultValue=""
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    type="number"
                                    label=""
                                    variant="standard"
                                    onChange={(e) => {
                                        field.onChange(e)
                                        if (!e.target.value || e.target.value == 0) {
                                            setValue("payment_method", "Credit")
                                            setSelectedPayment("Credit")
                                        } else {
                                            setValue("payment_method", "Cash")
                                            setSelectedPayment("Cash")
                                            clearErrors("due_date")
                                        }
                                    }}
                                    InputProps={{
                                        readOnly: purchase_id ? true : false,
                                        startAdornment: (
                                            <InputAdornment position="start">
                                                {user?.data?.selected_store?.currency_data?.symbol}
                                            </InputAdornment>
                                        ),
                                    }}
                                    error={errors?.purchase_paid?.message || ""}
                                    helperText={errors?.purchase_paid?.message || ""}
                                />
                            )}
                        />
                    </div>
                    <div className="flex items-center justify-between gap-10 mt-10">
                        <Typography className="font-semibold">
                            {t("DUEAMOUNT")}
                        </Typography>
                        <Typography className="font-medium text-green-400">
                            {user?.data?.selected_store?.currency_data?.symbol} {(parseFloat(watch("total")) - parseFloat(watch("purchase_paid") || 0))?.toFixed(2)}
                        </Typography>
                    </div>
                </Box>
            </div>
        </div>
    )
}

export default Summary