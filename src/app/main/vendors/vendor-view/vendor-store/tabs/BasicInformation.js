import { Autocomplete, TextField } from "@mui/material";
import { Controller } from "react-hook-form";

function BasicInformation({ setValue, errors, control, store_id }) {
    return (
        <div className="grid gap-10 lg:grid-cols-2">
            <Controller
                name="business_name"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        type="text"
                        name="name"
                        label="Business Name"
                        error={errors?.business_name?.message || ""}
                        helperText={errors?.business_name?.message || ""}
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
                name="business_mobile"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        type="number"
                        label="Mobile"
                        error={errors?.business_mobile?.message || ""}
                        helperText={errors?.business_mobile?.message || ""}
                    />
                )}
            />

            {!store_id && (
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

            {!store_id && (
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
                name="monthly_turnover"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        type="text"
                        label="Monthly Turnover"
                        error={errors?.monthly_turnover?.message || ""}
                        helperText={errors?.monthly_turnover?.message || ""}
                    />
                )}
            />

            <Controller
                name="business_type"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        type="text"
                        label="Business Type"
                        error={errors?.business_type?.message || ""}
                        helperText={errors?.business_type?.message || ""}
                    />
                )}
            />

            <Controller
                name="working_days"
                defaultValue=""
                control={control}
                render={({ field: { onChange, value } }) => (
                    <Autocomplete
                        className="mx-4 mt-8 mb-16"
                        onChange={(event, item) => {
                            onChange(item);
                            setValue("working_days", item);
                        }}
                        value={value}
                        options={[
                            { id: "5 Days", label: "5 Days" },
                            { id: "6 Days", label: "6 Days" },
                        ]}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                label="Working Days"
                                error={errors?.working_days || ""}
                                helperText={errors?.working_days?.id?.message || ""}
                            />
                        )}
                    />
                )}
            />

            <Controller
                name="working_time"
                defaultValue=""
                control={control}
                render={({ field: { onChange, value } }) => (
                    <Autocomplete
                        className="mx-4 mt-8 mb-16"
                        onChange={(event, item) => {
                            onChange(item);
                            setValue("working_time", item);
                        }}
                        value={value}
                        options={[
                            { id: "9 AM to 5 PM", label: "9 AM to 5 PM" },
                            { id: "9 AM to 6 PM", label: "9 AM to 6 PM" },
                            { id: "9 AM to 7 PM", label: "9 AM to 7 PM" },
                            { id: "10 AM to 7 PM", label: "9 AM to 6 PM" },
                        ]}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                label="Working Time"
                                error={errors?.working_time || ""}
                                helperText={errors?.working_time?.id?.message || ""}
                            />
                        )}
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
                        error={errors?.gst_no?.message || ""}
                        helperText={errors?.gst_no?.message || ""}
                    />
                )}
            />
        </div>
    )
}

export default BasicInformation