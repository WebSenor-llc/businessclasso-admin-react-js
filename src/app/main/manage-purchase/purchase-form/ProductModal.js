import { useForm, Controller } from "react-hook-form";
import { Dialog, DialogContent, AppBar, Toolbar, FormControl, FormControlLabel, Typography, Radio, RadioGroup, DialogActions, TextField, Button, Slide } from "@mui/material"
import * as yup from "yup"
import React, { useState } from "react"
import { yupResolver } from "@hookform/resolvers/yup";
import FuseCreateButton from "src/app/common/common-create-button/FuseCreateButton";
import DropdownPagination from "src/app/common/dropdown-pagination/DropdownPagination";
import AppConfig from "src/utils/appConfig";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { ProductDefaultValues, productSchema } from "./options";
import { showMessage } from "app/store/fuse/messageSlice";
import store from "app/store/index";
import apiService from "src/app/services/apiService/apiService";
import dayjs from "dayjs";

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

function ProductModal({ user, show, setShow, products, setProducts, setPrevValue, clearPrevErrors, purchase_id }) {
    const [searchedText, setSearchedText] = useState('')
    const [barcodeUpdating, setBarcodeUpdating] = useState(false)
    const { handleSubmit, control, setValue, getValues, watch, formState: { errors } }
        = useForm({ mode: 'onChange', defaultValues: ProductDefaultValues, resolver: yupResolver(productSchema) })

    function handleUpdateBarcode() {
        setBarcodeUpdating(true)
        const payload = new FormData()
        payload.append("master_product_id", watch("product_id.product_master.id"))
        payload.append("barcode_no", watch("new_barcode_no"))
        apiService.updateBarcode(payload).then(res => {
            if (res?.code == 200) {
                setValue(`barcode_no`, watch("new_barcode_no"))
                store.dispatch(showMessage({ message: res?.message, variant: 'success' }))
            }
        }).catch(error => console.log(error)).finally(() => setBarcodeUpdating(false))
    }

    const handleSearchOption = (query) => {
        setSearchedText(query)
    }

    function handleProductSelect(item) {
        setValue("amount", item?.price)
        setValue("selling_price", item?.selling_price)
        setValue("hsn_code", item?.hsn_code || '')
        setValue("barcode_no", item?.product_master?.barcode_no)
        setValue("unit_id", { id: item?.unit?.id, label: item?.unit?.name })
    }

    function calculatePerProductPrice() {
        const parsedAmount = parseFloat(getValues("amount"));
        const parsedQty = parseFloat(getValues("qty"));
        const parsedTax = parseFloat(getValues("tax.id")) || 0;
        const parsedSellingPrice = parseFloat(getValues("selling_price")) || 0
        let per_product_price = 0;
        if (parsedTax !== 0) {
            per_product_price = isNaN(parsedAmount) || isNaN(parsedQty) ? 0 : (parsedAmount * parsedQty) + ((parsedAmount * parsedQty * parsedTax) / 100);
        } else {
            per_product_price = isNaN(parsedAmount) || isNaN(parsedQty) ? 0 : (parsedAmount * parsedQty);
        }
        setValue("per_product_price", per_product_price);
        const profit = parsedSellingPrice - parsedAmount
        setValue("profit", profit)
    }

    function onSubmit(data) {
        const temp = [...products]
        temp.push(data)
        let total = 0
        temp.map(item => {
            total += parseInt(item?.per_product_price)
        })
        setPrevValue("total", total)
        setPrevValue("purchase_paid", total)
        setPrevValue("products", temp)
        setProducts(temp)
        clearPrevErrors("products")
        setShow(false)
    }

    return (
        <Dialog
            open={show}
            TransitionComponent={Transition}
            keepMounted
            onClose={() => setShow(false)}
            aria-describedby="alert-dialog-slide-description"
            PaperProps={{
                style: {
                    minWidth: '50%'
                }
            }}
        >
            <AppBar position="static" elevation={1}>
                <Toolbar className="flex w-full">
                    <Typography variant="subtitle1" color="inherit">
                        Add Products
                    </Typography>
                </Toolbar>
            </AppBar>
            <DialogContent>
                <div className="grid md:grid-cols-3 gap-10 py-10">
                    <div className="w-full">
                        <Controller
                            name={"product_id"}
                            defaultValue=""
                            control={control}
                            render={({ field: { onChange, value } }) => (
                                <DropdownPagination
                                    label={"Product"}
                                    onChange={(event, item) => {
                                        onChange(item);
                                        handleProductSelect(item)
                                    }}
                                    value={value}
                                    onSearch={handleSearchOption}
                                    resource="product"
                                    disabled={purchase_id ? true : false}
                                    errors={Boolean(errors?.product_id)}
                                    helperText={errors?.product_id?.id?.message}
                                />
                            )}
                        />
                        <FuseCreateButton title={"Create Product"} url={"/apps/product/form"} />
                    </div>

                    <div className="w-full">
                        <Controller
                            name={"unit_id"}
                            defaultValue=""
                            control={control}
                            render={({ field: { onChange, value } }) => (
                                <DropdownPagination
                                    label={"Unit"}
                                    onChange={(event, item) => {
                                        onChange(item)
                                    }}
                                    value={value}
                                    resource="unit"
                                    disabled={purchase_id ? true : false}
                                    errors={Boolean(errors?.unit_id)}
                                    helperText={errors?.unit_id?.id?.message}
                                />
                            )}
                        />
                        <FuseCreateButton title={"Create Unit"} url={"/apps/units/form"} />
                    </div>

                    <Controller
                        name={"amount"}
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label="Price"
                                type="number"
                                variant="outlined"
                                onChange={(e) => {
                                    field.onChange(e);
                                    calculatePerProductPrice();
                                }}
                                disabled={purchase_id ? true : false}
                                error={Boolean(errors?.amount)}
                                helperText={errors?.amount?.message}
                            />
                        )}
                    />

                    {user?.data?.selected_store?.type_of_ownership == AppConfig.register_id && user?.data?.selected_store?.is_exempted != 1 && (
                        <div>
                            <Controller
                                name={"tax"}
                                defaultValue=""
                                control={control}
                                render={({ field: { onChange, value } }) => (
                                    <DropdownPagination
                                        label={"Tax in %"}
                                        onChange={(event, item) => {
                                            onChange(item);
                                            calculatePerProductPrice();
                                        }}
                                        value={value}
                                        resource={`tax?store_id=${user?.data?.selected_store?.id}`}
                                        disabled={purchase_id ? true : false}
                                        errors={Boolean(errors?.tax)}
                                        helperText={errors?.tax?.id?.message}
                                    />
                                )}
                            />
                            <FuseCreateButton title={"Create Tax"} url={"/apps/tax/form"} />
                        </div>
                    )}

                    <Controller
                        name={"qty"}
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label="Quantity"
                                type="number"
                                variant="outlined"
                                onChange={(e) => {
                                    field.onChange(e);
                                    calculatePerProductPrice();
                                }}
                                disabled={purchase_id ? true : false}
                                error={Boolean(errors?.qty)}
                                helperText={errors?.qty?.message}
                            />
                        )}
                    />

                    <div className="w-full">
                        <Controller
                            name={"selling_price"}
                            defaultValue=""
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    label="Selling Price"
                                    type="number"
                                    variant="outlined"
                                    className="w-full"
                                    disabled={purchase_id ? true : false}
                                    onChange={(e) => {
                                        field.onChange(e)
                                        calculatePerProductPrice()
                                    }}
                                    error={Boolean(errors?.selling_price)}
                                    helperText={errors?.selling_price?.message}
                                />
                            )}
                        />

                        {user?.data?.selected_store?.type_of_ownership == AppConfig.register_id && user?.data?.selected_store?.is_exempted != 1 && (
                            <FormControl disabled={purchase_id ? true : false}>
                                <RadioGroup
                                    row
                                    aria-labelledby="demo-row-radio-buttons-group-label"
                                    name="row-radio-buttons-group"
                                    defaultValue="inclusive"
                                    onChange={(e) => setValue("tax_type", e.target.value)}
                                >
                                    <FormControlLabel value="inclusive" control={<Radio />} label={
                                        <div className="text-sm">Inclusive GST</div>
                                    } />
                                    <FormControlLabel value="exclusive" control={<Radio />} label={
                                        <div className="text-sm">Exclusive GST</div>
                                    } />
                                </RadioGroup>
                            </FormControl>
                        )}
                    </div>

                    <Controller
                        name={"per_product_price"}
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label="Purchase Billing Price"
                                disabled
                                type="number"
                                variant="outlined"
                                error={Boolean(errors?.per_product_price)}
                                helperText={errors?.per_product_price?.message}
                            />
                        )}
                    />

                    <Controller
                        name={"profit"}
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label="Profit"
                                type="number"
                                variant="outlined"
                                disabled
                                error={Boolean(errors?.profit)}
                                helperText={errors?.profit?.message}
                            />
                        )}
                    />

                    <div className="w-full">
                        <Controller
                            name={"fix_cashback_amount"}
                            defaultValue=""
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    label={watch("cashback_type") == 'Fixed' ? "Fix Cashback in Flat" : "Fix Cashback in Percent"}
                                    type="number"
                                    variant="outlined"
                                    className="w-full"
                                    disabled={purchase_id ? true : false}
                                    error={Boolean(errors?.fix_cashback_amount)}
                                    helperText={errors?.fix_cashback_amount?.message}
                                />
                            )}
                        />

                        <FormControl disabled={purchase_id ? true : false}>
                            <RadioGroup
                                row
                                aria-labelledby="demo-row-radio-buttons-group-label"
                                name="row-radio-buttons-group"
                                defaultValue="Fixed"
                                onChange={(e) => {
                                    setValue("fix_cashback_amount", '')
                                    setValue("cashback_type", e.target.value)
                                }}
                            >
                                <FormControlLabel value="Fixed" control={<Radio />} label={
                                    <div className="text-sm">Fixed</div>
                                } />
                                <FormControlLabel value="Percent" control={<Radio />} label={
                                    <div className="text-sm">In Percent</div>
                                } />
                            </RadioGroup>
                        </FormControl>
                    </div>

                    <Controller
                        name={"alert_stock"}
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label="Alert Stock (Optional)"
                                type="number"
                                variant="outlined"
                                disabled={purchase_id ? true : false}
                                error={Boolean(errors?.alert_stock)}
                                helperText={errors?.alert_stock?.message}
                            />
                        )}
                    />

                    <Controller
                        name={"batch_no"}
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label="Batch Number (Optional)"
                                type="text"
                                variant="outlined"
                                disabled={purchase_id ? true : false}
                                error={Boolean(errors?.batch_no)}
                                helperText={errors?.batch_no?.message}
                            />
                        )}
                    />

                    {watch(`barcode_no`) ? (
                        <Controller
                            name={`barcode_no`}
                            control={control}
                            defaultValue=""
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    label="Barcode Number"
                                    type="text"
                                    variant="outlined"
                                    disabled
                                />
                            )}
                        />
                    ) : (
                        <div className="flex items-center gap-10">
                            <Controller
                                name={"new_barcode_no"}
                                defaultValue=""
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Barcode Number"
                                        type="text"
                                        variant="outlined"
                                        disabled={purchase_id ? true : false}
                                        onChange={(e) => {
                                            field.onChange(e)

                                        }}
                                        error={Boolean(errors?.new_barcode_no)}
                                        helperText={errors?.new_barcode_no?.message}
                                    />
                                )}
                            />
                            {watch("new_barcode_no") && (
                                <Button
                                    variant="contained"
                                    color="secondary"
                                    disabled={!!barcodeUpdating}
                                    onClick={handleUpdateBarcode}
                                >
                                    Update
                                </Button>
                            )}
                        </div>
                    )}
                </div>
                <Typography className="my-10 font-medium">
                    Product Placing Position In Stock
                </Typography>
                <div className="grid md:grid-cols-3 gap-10 py-10">
                    <Controller
                        name={`floor_no`}
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label="Floor Number (Optional)"
                                type="text"
                                variant="outlined"
                                disabled={purchase_id ? true : false}
                                error={Boolean(errors?.floor_no)}
                                helperText={errors?.floor_no?.message}
                            />
                        )}
                    />

                    <Controller
                        name={`rack_no`}
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label="Rack Number (Optional)"
                                type="text"
                                variant="outlined"
                                disabled={purchase_id ? true : false}
                                error={Boolean(errors?.rack_no)}
                                helperText={errors?.rack_no?.message}
                            />
                        )}
                    />

                    <Controller
                        name={`row_no`}
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label="Row Number (Optional)"
                                type="text"
                                variant="outlined"
                                disabled={purchase_id ? true : false}
                                error={Boolean(errors?.row_no)}
                                helperText={errors?.row_no?.message}
                            />
                        )}
                    />

                    <Controller
                        name={`box_no`}
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label="Box Number (Optional)"
                                type="text"
                                variant="outlined"
                                disabled={purchase_id ? true : false}
                                error={Boolean(errors?.box_no)}
                                helperText={errors?.box_no?.message}
                            />
                        )}
                    />

                    <Controller
                        name={`hsn_code`}
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label="HSN Code (Optional)"
                                type="text"
                                variant="outlined"
                                disabled={purchase_id ? true : false}
                                error={Boolean(errors?.hsn_code)}
                                helperText={errors?.hsn_code?.message}
                            />
                        )}
                    />

                    <Controller
                        name={`expiry_date`}
                        control={control}
                        defaultValue=""
                        render={({ field }) => (
                            <LocalizationProvider dateAdapter={AdapterDayjs}>
                                <DemoContainer components={["DatePicker", "DatePicker"]}>
                                    <DatePicker
                                        {...field}
                                        className="w-full"
                                        format="DD-MM-YYYY"
                                        label="Expiry Date (Optional)"
                                        minDate={dayjs()}
                                        disabled={purchase_id ? true : false}
                                        slotProps={{
                                            textField: {
                                                error: errors?.expiry_date || "",
                                                helperText: errors?.expiry_date?.message || "",
                                            },
                                        }}
                                    />
                                </DemoContainer>
                            </LocalizationProvider>
                        )}
                    />
                </div>
            </DialogContent>
            <DialogActions>
                <Button onClick={() => setShow(false)}>Cancel</Button>
                <Button
                    variant="contained"
                    color="secondary"
                    onClick={handleSubmit(onSubmit)}
                >
                    Add
                </Button>
            </DialogActions>
        </Dialog>
    )
}

export default ProductModal