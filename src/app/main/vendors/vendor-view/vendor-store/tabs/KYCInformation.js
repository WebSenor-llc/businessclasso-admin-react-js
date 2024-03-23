import { TextField } from "@mui/material"
import { Controller } from "react-hook-form"

function KYCInformation({ data, control, errors, }) {
    const handleKeyPress = (event) => {
        if (event.key === '-' || event.key === 'e' || event.key === 'E') {
            event.preventDefault();
        }
    };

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
                        type="number"
                        InputProps={{
                            readOnly: data?.vendor?.aadhar_verification_status == 1,
                            inputProps: {
                                min: 0,
                                inputMode: 'numeric',
                            },
                            onKeyPress: handleKeyPress,
                        }}
                        label="Aadhar Card Number"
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
                        label="Pan Card Number"
                        InputProps={{
                            readOnly: data?.is_default == 1 ?
                                data?.vendor?.pancard_verification_status == 1
                                : data?.user?.pancard_verification_status == 1
                        }}
                        error={errors?.pancard_no?.message || ""}
                        helperText={errors?.pancard_no?.message || ""}
                    />
                )}
            />
            <Controller
                name="gst_no"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        type="text"
                        label="GST Number"
                        InputProps={{
                            readOnly: data?.gst_verification_status == 1
                        }}
                        error={errors?.gst_no?.message || ""}
                        helperText={errors?.gst_no?.message || ""}
                    />
                )}
            />

        </div>
    )
}

export default KYCInformation