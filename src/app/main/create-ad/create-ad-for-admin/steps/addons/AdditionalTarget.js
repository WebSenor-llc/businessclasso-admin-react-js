import { Button, FormControl, FormControlLabel, Radio, RadioGroup, TextField, Tooltip } from "@mui/material";
import { Controller } from "react-hook-form";
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

function AdditionalTarget({ watch, setModalData, setShowDeleteModal, setValue, errors, control, getActionOneRate, }) {
    const handleKeyPress = (event) => {
        if (event.key === '-' || event.key === 'e' || event.key === 'E') {
          event.preventDefault();
        }
      };
    
    
    return (
        <div className="mt-10">
            <div className="text-sm flex items-center gap-5 mt-2">
                Additional Target
                <Tooltip>
                    <InfoOutlinedIcon />
                </Tooltip>
            </div>
            <div className="font-semibold">Choose any of the 1 action</div>
            <div className="grid grid-cols-2">
                <FormControl>
                    <RadioGroup
                        aria-labelledby="demo-radio-buttons-group-label"
                        name="radio-buttons-group"
                        className="grid grid-cols-2"
                        onChange={(e) => getActionOneRate(e.target.value)}
                        value={watch("action_one.type")}
                    >
                        <FormControlLabel
                            value="install_app"
                            control={<Radio />}
                            label="Install App"
                        />
                        <FormControlLabel
                            value="subscribe"
                            control={<Radio />}
                            label="Subscribe to Youtube"
                        />
                        <FormControlLabel
                            value="visit_website"
                            control={<Radio />}
                            label="Visit Website"
                        />

                        <FormControlLabel
                            value="buy_now"
                            control={<Radio />}
                            label="Buy Now"
                        />
                    </RadioGroup>
                </FormControl>
            </div>

            {watch("action_one.type") && (
                <div className="mt-5">
                    <div className="flex items-center justify-between">
                        <div className="font-medium mb-4">
                            Share Rate : ₹ {watch("action_one.rate") || 0}
                        </div>
                        {watch("action_one.primary_key") && (
                            <div>
                                <Button
                                    variant="contained"
                                    className="primary-color"
                                    onClick={() => {
                                        setModalData({
                                            data: watch("action_one"),
                                            type: "add-on",
                                        });
                                        setShowDeleteModal(true);
                                    }}
                                >
                                    Clear
                                </Button>
                            </div>
                        )}
                    </div>
                    <div className="grid lg:grid-cols-2 gap-10">
                        <Controller
                            name="action_one.qty"
                            defaultValue=""
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    className="mx-4 mt-8 mb-16"
                                    label="Quantity"
                                    type="number"
                                    variant="outlined"
                                    // InputProps={{
                                    //     inputProps: {
                                    //         min: 0,
                                    //         inputMode: 'numeric',
                                    //     },
                                    //     onKeyPress: handleKeyPress,
                                    // }}
                                    onChange={(e) => {
                                        field.onChange(e);
                                        const newAmount =
                                            parseFloat(e.target.value) * watch("action_one.rate") ||
                                            0;
                                        setValue("action_one.amount", newAmount);
                                    }}
                                    error={errors?.action_one?.qty || ""}
                                    helperText={errors?.action_one?.qty?.message || ""}
                                />
                            )}
                        />

                        <Controller
                            name="action_one.rate"
                            defaultValue=""
                            control={control}
                            render={({ field: { onChange, value } }) => (
                                <TextField
                                    className="mx-4 mt-8 mb-16"
                                    label="Rate"
                                    type="number"
                                    variant="outlined"
                                    onChange={(e) => {
                                        onChange(e.target.value);
                                        setValue("action_one.customer_commission", 0);
                                        setValue("action_one.admin_fee", 0);
                                        const total_amount =
                                            Number(e.target.value) *
                                            Number(watch("action_one.qty"));
                                        setValue("action_one.amount", total_amount);
                                    }}
                                    // InputProps={{
                                    //     inputProps: {
                                    //         min: 0,
                                    //         inputMode: 'numeric',
                                    //     },
                                    //     onKeyPress: handleKeyPress,
                                    // }}
                                    value={value}
                                    error={errors?.action_one?.rate || ""}
                                    helperText={errors?.action_one?.rate?.message || ""}
                                />
                            )}
                        />

                        <Controller
                            name="action_one.customer_commission"
                            defaultValue=""
                            control={control}
                            render={({ field: { onChange, value } }) => (
                                <TextField
                                    className="mx-4 mt-8 mb-16"
                                    label="Customer Commission"
                                    type="number"
                                    variant="outlined"
                                    // InputProps={{
                                    //     inputProps: {
                                    //         min: 0,
                                    //         inputMode: 'numeric',
                                    //     },
                                    //     onKeyPress: handleKeyPress,
                                    // }}
                                    value={value}
                                    onChange={(e) => {
                                        onChange(e.target.value);
                                        setValue("action_one.admin_fee", 0);
                                    }}
                                    error={errors?.action_one?.customer_commission || ""}
                                    helperText={
                                        errors?.action_one?.customer_commission?.message || ""
                                    }
                                />
                            )}
                        />

                        <Controller
                            name="action_one.admin_fee"
                            defaultValue=""
                            control={control}
                            render={({ field: { value } }) => (
                                <TextField
                                    className="mx-4 mt-8 mb-16"
                                    label="Admin Fee"
                                    type="number"
                                    // InputProps={{
                                    //     inputProps: {
                                    //         min: 0,
                                    //         inputMode: 'numeric',
                                    //     },
                                    //     onKeyPress: handleKeyPress,
                                    // }}
                                    variant="outlined"
                                    disabled
                                    value={value}
                                    error={errors?.action_one?.admin_fee || ""}
                                    helperText={errors?.action_one?.admin_fee?.message || ""}
                                />
                            )}
                        />

                        <Controller
                            name="action_one.amount"
                            defaultValue=""
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    className="mx-4 mt-8 mb-16"
                                    label="Amount"
                                    type="number"
                                    variant="outlined"
                                    // InputProps={{
                                    //     inputProps: {
                                    //         min: 0,
                                    //         inputMode: 'numeric',
                                    //     },
                                    //     onKeyPress: handleKeyPress,
                                    // }}
                                    disabled
                                    error={errors?.action_one?.amount || ""}
                                    helperText={errors?.action_one?.amount?.message || ""}
                                />
                            )}
                        />

                        <Controller
                            name="action_one.link"
                            defaultValue=""
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    className="mx-4 mt-8 mb-16"
                                    label="Add Link"
                                    type="text"
                                    variant="outlined"
                                    error={errors?.action_one?.link || ""}
                                    helperText={errors?.action_one?.link?.message || ""}
                                />
                            )}
                        />
                    </div>
                </div>
            )}
        </div>
    )

}

export default AdditionalTarget