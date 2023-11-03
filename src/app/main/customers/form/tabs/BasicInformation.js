import { Autocomplete, TextField } from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { Controller } from "react-hook-form";

function BasicInformation({metaData, control, errors, customer_id,setValue }) {
    const handleKeyPress = (event) => {
        if (event.key === '-' || event.key === 'e' || event.key === 'E') {
          event.preventDefault();
        }
      };
    
    
    return (
        <div className="grid gap-10 lg:grid-cols-2">
            <Controller
                name="name"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        type="text"
                        name="name"
                        label="Name"
                        error={errors?.name?.message || ""}
                        helperText={errors?.name?.message || ""}
                    />
                )}
            />
            <Controller
                name="username"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                    {...field}
                    disabled={customer_id?true:false}
                        className="mx-4 mt-8 mb-16"
                        type="text"
                        name="username"
                        label="User Name"
                        error={errors?.username?.message || ""}
                        helperText={errors?.username?.message || ""}
                    />
                )}
            />

            <Controller
                name="email"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        type="text"
                        label="Email"
                        error={errors?.email?.message || ""}
                        helperText={errors?.email?.message || ""}
                    />
                )}
            />

            <Controller
                name="mobile"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        type="number"
                        label="Mobile"
                        InputProps={{
                            inputProps: {
                                min: 0,
                                inputMode: 'numeric',
                            },
                            onKeyPress: handleKeyPress,
                        }}
                        error={errors?.mobile?.message || ""}
                        helperText={errors?.mobile?.message || ""}
                    />
                )}
            />

            <Controller
                name="dob"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DemoContainer components={["DatePicker", "DatePicker"]}>
                            <DatePicker
                                className="w-full"
                                {...field}
                                format="YYYY-MM-DD"
                                label="Date of Birth"
                                slotProps={{
                                    textField: {
                                        helperText: errors?.dob?.message || "",
                                        error: errors?.dob?.message || "",
                                    },
                                }}
                            />
                        </DemoContainer>
                    </LocalizationProvider>
                )}
            />

            {!customer_id && (
                <Controller
                    name="password"
                    defaultValue=""
                    control={control}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            className="mx-4 mt-8 mb-16"
                            type="password"
                            label="Password"
                            error={errors?.password?.message || ""}
                            helperText={errors?.password?.message || ""}
                        />
                    )}
                />
            )}

            {!customer_id && (
                <Controller
                    name="password_confirmation"
                    defaultValue=""
                    control={control}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            className="mx-4 mt-8 mb-16"
                            type="password"
                            label="Password Confirmation"
                            error={errors?.password_confirmation?.message || ""}
                            helperText={errors?.password_confirmation?.message || ""}
                        />
                    )}
                />
            )}

            <Controller
                name="status"
                defaultValue=""
                control={control}
                render={({ field: { onChange, value } }) => (
                    <Autocomplete
                        className="mx-4 mt-8 mb-16"
                        onChange={(event, item) => {
                            onChange(item);
                            setValue("status", item);
                        }}
                        value={value}
                        options={[
                            { id: "Active", label: "Active" },
                            { id: "Inactive", label: "Inactive" },
                        ]}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                label="Status"
                                error={errors?.status || ""}
                                helperText={errors?.status?.id?.message || ""}
                            />
                        )}
                    />
                )}
            />
             <Controller
                name="religion"
                defaultValue=""
                control={control}
                render={({ field: { onChange, value } }) => (
                    <Autocomplete
                        className="mx-4 mt-8 mb-16"
                        onChange={(event, item) => {
                            onChange(item);
                            setValue("religion", item);
                        }}
                        value={value}
                        options={metaData?.religion}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                label="Religion"
                                error={errors?.religion || ""}
                                helperText={errors?.religion?.id?.message || ""}
                            />
                        )}
                    />
                )}
            />
            <Controller
                name="occupation"
                defaultValue=""
                control={control}
                render={({ field: { onChange, value } }) => (
                    <Autocomplete
                        className="mx-4 mt-8 mb-16"
                        onChange={(event, item) => {
                            onChange(item);
                            setValue("occupation", item);
                        }}
                        value={value}
                        options={metaData?.occupation}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                label="Occupation"
                                error={errors?.occupation || ""}
                                helperText={errors?.occupation?.id?.message || ""}
                            />
                        )}
                    />
                )}
            />
        </div>
    )
}

export default BasicInformation