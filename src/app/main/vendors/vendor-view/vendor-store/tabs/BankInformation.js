import { TextField } from "@mui/material"
import { Controller } from "react-hook-form"

function BankInformation({ control, errors, }) {
    const handleKeyPress = (event) => {
        if (event.key === '-' || event.key === 'e' || event.key === 'E') {
          event.preventDefault();
        }
      };
    
    
    return (
        <div className="grid gap-10 lg:grid-cols-2">
            <Controller
                name="bank_name"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        type="text"
                        label="Bank Name*"
                        error={errors?.bank_name?.message || ""}
                        helperText={errors?.bank_name?.message || ""}
                    />
                )}
            />
            <Controller
            name="account_holder_name"
            defaultValue=""
            control={control}
            render={({ field }) => (
                <TextField
                    {...field}
                    className="mx-4 mt-8 mb-16"
                    type="text"
                    label="Account Holder Name*"
                    error={errors?.account_holder_name?.message || ""}
                    helperText={errors?.account_holder_name?.message || ""}
                />
            )}
        />

            <Controller
                name="account_number"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        type="number"
                        InputProps={{
                            inputProps: {
                                min: 0,
                                inputMode: 'numeric',
                            },
                            onKeyPress: handleKeyPress,
                        }}
                        label="Bank Account Number*"
                        error={errors?.account_number?.message || ""}
                        helperText={errors?.account_number?.message || ""}
                    />
                )}
            />
             <Controller
                name="account_number"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        type="number"
                        InputProps={{
                            inputProps: {
                                min: 0,
                                inputMode: 'numeric',
                            },
                            onKeyPress: handleKeyPress,
                        }}
                        label="Account Number Confirmation*"
                        error={errors?.account_number?.message || ""}
                        helperText={errors?.account_number?.message || ""}
                    />
                )}
            />

            
            

            <Controller
                name="ifsc_code"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        type="text"
                        label="IFSC Code*"
                        error={errors?.ifsc_code?.message || ""}
                        helperText={errors?.ifsc_code?.message || ""}
                    />
                )}
            />
        </div>
    )
}

export default BankInformation