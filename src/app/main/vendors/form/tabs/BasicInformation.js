import { Visibility, VisibilityOff } from "@mui/icons-material";
import { Autocomplete, IconButton, InputAdornment, TextField } from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { useState } from "react";
import { Controller } from "react-hook-form";

function BasicInformation({ t, data, control, errors, setValue, vendor_id, metaData }) {
    const [showPassword, setShowPassword] = useState(false);
    const [cshowPassword, setCShowPassword] = useState(false);
    const handleClickShowPassword = () => setShowPassword((show) => !show);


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
                        label={t("NAME")}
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
                        disabled={vendor_id ? true : false}
                        className="mx-4 mt-8 mb-16"
                        type="text"
                        name="username"
                        label={t("USERNAME")}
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
                        label={t("EMAIL")}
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
                        label={t("MOBILE")}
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
                                format="DD-MM-YYYY"
                                label={t("DOB")}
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

            {!vendor_id && (
                <Controller
                    name="password"
                    defaultValue=""
                    control={control}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            className="mx-4 mt-8 mb-16"
                            label={t("PASSWORD")}
                            error={errors?.password?.message || ""}
                            helperText={errors?.password?.message || ""}
                            type={showPassword ? "text" : "password"}
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            aria-label="toggle password visibility"
                                            onClick={handleClickShowPassword}
                                            onMouseDown={(e) => e.preventDefault()}
                                            edge="end"
                                        >
                                            {showPassword ? <VisibilityOff className="text-20" /> : <Visibility className="text-20" />}
                                        </IconButton>
                                    </InputAdornment>
                                )
                            }}
                        />
                    )}
                />
            )}

            {!vendor_id && (
                <Controller
                    name="password_confirmation"
                    defaultValue=""
                    control={control}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            className="mx-4 mt-8 mb-16"
                            label={t("CONFIRMPASSWORD")}
                            error={errors?.password_confirmation?.message || ""}
                            helperText={errors?.password_confirmation?.message || ""}
                            type={cshowPassword ? "text" : "password"}
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            aria-label="toggle password visibility"
                                            onClick={() => { setCShowPassword(!cshowPassword) }}
                                            onMouseDown={(e) => e.preventDefault()}
                                            edge="end"
                                        >
                                            {cshowPassword ? <VisibilityOff className="text-20" /> : <Visibility className="text-20" />}
                                        </IconButton>
                                    </InputAdornment>
                                )
                            }}
                        />
                    )}
                />
            )}

            <Controller
                name="business_name"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        type="text"
                        label={t("BUSINESSNAME")}
                        error={errors?.business_name?.message || ""}
                        helperText={errors?.business_name?.message || ""}
                    />
                )}
            />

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
                                label={t("STATUS")}
                                error={errors?.status || ""}
                                helperText={errors?.status?.id?.message || ""}
                            />
                        )}
                    />
                )}
            />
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
                        InputProps={{
                            readOnly: data?.aadhar_verification_status == 1
                        }}
                        error={errors?.aadhar_no?.message || ""}
                        helperText={errors?.aadhar_no?.message || ""}
                    />
                )}
            />
            <Controller
                name="gender"
                defaultValue=""
                control={control}
                render={({ field: { onChange, value } }) => (
                    <Autocomplete
                        className="mx-4 mt-8 mb-16"
                        onChange={(event, item) => {
                            onChange(item);
                            setValue("gender", item);
                        }}
                        value={value}
                        options={metaData?.gender}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                label={t("GENDER")}
                                error={errors?.gender || ""}
                                helperText={errors?.gender?.id?.message || ""}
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
                                label={t("RELIGION")}
                                error={errors?.religion || ""}
                                helperText={errors?.religion?.id?.message || ""}
                            />
                        )}
                    />
                )}
            />
            <Controller
                name="marital_status"
                defaultValue=""
                control={control}
                render={({ field: { onChange, value } }) => (
                    <Autocomplete
                        className="mx-4 mt-8 mb-16"
                        onChange={(event, item) => {
                            onChange(item);
                            setValue("marital_status", item);
                        }}
                        value={value}
                        options={[
                            { id: "Married", label: "Married" },
                            { id: 'Unmarried', label: "Unmarried" }
                        ]}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                label={t("MARITALSTATUS")}
                                error={errors?.marital_status || ""}
                                helperText={errors?.marital_status?.id?.message || ""}
                            />
                        )}
                    />
                )}
            />
            <Controller
                name="language"
                defaultValue=""
                control={control}
                render={({ field: { onChange, value } }) => (
                    <Autocomplete
                        className="mx-4 mt-8 mb-16"
                        onChange={(event, item) => {
                            onChange(item);
                            setValue("language", item);
                        }}
                        value={value}
                        options={[
                            { id: "Hindi", label: "Hindi" },
                            { id: 'English', label: "English" }
                        ]}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                label={t("PREFEREDLANGUAGE")}
                                error={errors?.language || ""}
                                helperText={errors?.language?.id?.message || ""}
                            />
                        )}
                    />
                )}
            />

            <Controller
                name="qualification"
                defaultValue=""
                control={control}
                render={({ field: { onChange, value } }) => (
                    <Autocomplete
                        className="mx-4 mt-8 mb-16"
                        onChange={(event, item) => {
                            onChange(item);
                            setValue("qualification", item);
                        }}
                        value={value}
                        options={metaData?.qualification}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                label={t("QUALIFICATION")}
                                error={errors?.qualification || ""}
                                helperText={errors?.qualification?.id?.message || ""}
                            />
                        )}
                    />
                )}
            />

        </div>
    )
}

export default BasicInformation