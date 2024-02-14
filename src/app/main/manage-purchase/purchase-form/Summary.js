import { Box, InputAdornment, TextField, Typography } from "@mui/material"
import { Controller } from "react-hook-form"

function Summary({ watch, user, errors, control }) {
    return (
        <div className="mt-10 w-full">
            <Typography className="text-lg font-medium mb-10 text-right">Summary</Typography>

            <div className="flex justify-end">
                <Box className="p-[30px] w-[50%] rounded-md bg-[aliceblue]">
                    <div className="flex items-center justify-between gap-10">
                        <Typography className="font-semibold">
                            Total Amount
                        </Typography>
                        <Typography className="font-medium">
                        {user?.data?.selected_store?.currency_data?.symbol} {(parseFloat(watch("total")))?.toFixed(2)}
                        </Typography>
                    </div>
                    <div className="flex items-center justify-between gap-10 mt-10">
                        <Typography className="font-semibold">
                            Paid Amount (editable)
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
                                    InputProps={{
                                        startAdornment: <InputAdornment position="start">
                                            {user?.data?.selected_store?.currency_data?.symbol}
                                        </InputAdornment>,
                                    }}
                                    error={errors?.purchase_paid?.message || ""}
                                    helperText={errors?.purchase_paid?.message || ""}
                                />
                            )}
                        />
                    </div>
                    <div className="flex items-center justify-between gap-10 mt-10">
                        <Typography className="font-semibold">
                            Due Amount
                        </Typography>
                        <Typography className="font-medium text-green-400">
                            {user?.data?.selected_store?.currency_data?.symbol} {Number(watch("total")) - (Number(watch("purchase_paid") || 0))}
                        </Typography>
                    </div>
                </Box>
            </div>
        </div>
    )
}

export default Summary