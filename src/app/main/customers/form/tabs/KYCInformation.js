import { TextField } from "@mui/material"
import { Controller } from "react-hook-form"

function KYCInformation({ t, errors, control }) {
    return (
        <div className="grid gap-10 lg:grid-cols-2">
            <Controller
                name="aadhar_no"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        type="text"
                        label={t("AADHARCARDNO")}
                        error={errors?.aadhar_no?.message || ""}
                        helperText={errors?.aadhar_no?.message || ""}
                    />
                )}
            />

            <Controller
                name="pancard_no"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        type="text"
                        label={t("PANNUMBER")}
                        error={errors?.pancard_no?.message || ""}
                        helperText={errors?.pancard_no?.message || ""}
                    />
                )}
            />
        </div>
    )
}

export default KYCInformation