import { TextField, Typography } from "@mui/material"
import { Controller } from "react-hook-form"

function TerminateContent({ control, errors }) {
    return (
        <div>
            <Typography>
                Your ads will immediately be stopped and removed from the system. And this action is irreversible.
                Any left balance of this ads campaign will be refunded back in your main wallet.
            </Typography>

            <div className="w-full flex justify-center">
                <img src="assets/images/advertisement/terminate-ad.jpg" className="w-[40%] h-auto" />
            </div>

            <Controller
                name="reason"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="w-full"
                        label="Enter Reason"
                        type="text"
                        variant="outlined"
                        error={Boolean(errors?.reason?.message)}
                        helperText={errors?.reason?.message}
                    />
                )}
            />
        </div>
    )
}

export default TerminateContent