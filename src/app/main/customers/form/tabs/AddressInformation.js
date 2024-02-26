import { Autocomplete, TextField } from "@mui/material";
import { Controller } from "react-hook-form";

function AddressInformation({ t, control, errors, areaOptions, setValue, handleSearchLocation, handleSelectArea }) {

    const handleKeyPress = (event) => {
        if (event.key === '-' || event.key === 'e' || event.key === 'E') {
            event.preventDefault();
        }
    };


    return (
        <div className="grid lg:grid-cols-2 gap-10">
            <Controller
                name="pincode"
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
                        label={t("PINCODE")}
                        onChange={(e) => {
                            field.onChange(e)
                            handleSearchLocation(e.target.value)
                        }}
                        error={errors?.pincode?.message || ""}
                        helperText={errors?.pincode?.message || ""}
                    />
                )}
            />

            <Controller
                name="area"
                defaultValue=""
                control={control}
                render={({ field: { onChange, value } }) => (
                    <Autocomplete
                        className="mx-4 mt-8 mb-16"
                        onChange={(event, item) => {
                            onChange(item);
                            setValue("area", item);
                            handleSelectArea(item)
                        }}
                        value={value}
                        options={areaOptions}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                label={t("AREA")}
                                error={errors?.area?.id || ""}
                                helperText={errors?.area?.id?.message || ""}
                            />
                        )}
                    />
                )}
            />

            <Controller
                name="country"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        label={t("COUNTRY")}
                        type="text"
                        variant="outlined"
                        disabled
                        fullWidth
                    />
                )}
            />

            <Controller
                name="state"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        type="text"
                        label={t("STATE")}
                        disabled
                        error={errors?.state?.message || ""}
                        helperText={errors?.state?.message || ""}
                    />
                )}
            />

            <Controller
                name="city"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        type="text"
                        label={t("CITY")}
                        disabled
                        error={errors?.city?.message || ""}
                        helperText={errors?.city?.message || ""}
                    />
                )}
            />

            <Controller
                name="tehsil"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        label={t("TEHSIL")}
                        type="text"
                        variant="outlined"
                        fullWidth
                        error={errors?.tehsil || ""}
                        helperText={errors?.tehsil?.message || ""}
                    />
                )}
            />

            <Controller
                name="ward_no"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        label={t("WARDNUMBER")}
                        type="number"
                        variant="outlined"
                        InputProps={{
                            inputProps: {
                                min: 0,
                                inputMode: 'numeric',
                            },
                            onKeyPress: handleKeyPress,
                        }}
                        fullWidth
                        error={errors?.ward_no || ""}
                        helperText={errors?.ward_no?.message || ""}
                    />
                )}
            />

            <Controller
                name="sector"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        label={t("SECTORNUMBER")}
                        type="number"
                        InputProps={{
                            inputProps: {
                                min: 0,
                                inputMode: 'numeric',
                            },
                            onKeyPress: handleKeyPress,
                        }}
                        variant="outlined"
                        fullWidth
                    />
                )}
            />

            <Controller
                name="shop_no"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        label={t("SHOPHOUSEOFFICE")}
                        type="number"
                        variant="outlined"
                        InputProps={{
                            inputProps: {
                                min: 0,
                                inputMode: 'numeric',
                            },
                            onKeyPress: handleKeyPress,
                        }}
                        fullWidth
                    />
                )}
            />

            <Controller
                name="street_name"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        label={t("STREETNAME")}
                        type="text"
                        variant="outlined"
                        fullWidth
                    />
                )}
            />

            <Controller
                name="street_no"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        label={t("STREETNUMBER")}
                        type="number"
                        InputProps={{
                            inputProps: {
                                min: 0,
                                inputMode: 'numeric',
                            },
                            onKeyPress: handleKeyPress,
                        }}
                        variant="outlined"
                        fullWidth
                    />
                )}
            />
        </div>
    )
}

export default AddressInformation