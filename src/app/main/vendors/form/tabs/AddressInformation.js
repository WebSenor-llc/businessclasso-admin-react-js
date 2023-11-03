import { Autocomplete, TextField } from "@mui/material";
import { Controller } from "react-hook-form";

function AddressInformation({ areaOptions, control, errors, handleSelectArea, handleSearchLocation, setValue }) {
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
                        label="PIN Code"
                        InputProps={{
                                    inputProps: {
                                        min: 0,
                                        inputMode: 'numeric',
                                    },
                                    onKeyPress: handleKeyPress,
                                }}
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
                                label="Area"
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
                        label="Country"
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
                        label="State"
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
                        label="City"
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
                        label="Tehsil"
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
                        label="Ward number"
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
                        label="Sector number"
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
                name="shop_no"
                defaultValue=""
                control={control}
                render={({ field }) => (
                    <TextField
                        {...field}
                        className="mx-4 mt-8 mb-16"
                        label="Shop no/House no/Office no"
                        type="number"
                        variant="outlined"
                        fullWidth
                        InputProps={{
                                    inputProps: {
                                        min: 0,
                                        inputMode: 'numeric',
                                    },
                                    onKeyPress: handleKeyPress,
                                }}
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
                        label="Street Name"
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
                        label="Street number"
                        type="number"
                        variant="outlined"
                        fullWidth
                        InputProps={{
                                    inputProps: {
                                        min: 0,
                                        inputMode: 'numeric',
                                    },
                                    onKeyPress: handleKeyPress,
                                }}
                    />
                )}
            />
        </div>
    )
}

export default AddressInformation