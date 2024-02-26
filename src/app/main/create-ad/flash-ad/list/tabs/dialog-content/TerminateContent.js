import { TextField, Typography } from "@mui/material"
import { Controller } from "react-hook-form"

function TerminateContent({ t, control, errors }) {
    return (
        <div>
            <Typography>
                {t("STOPADMESSAGE")}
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
                        label={t("ENTERREASON")}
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