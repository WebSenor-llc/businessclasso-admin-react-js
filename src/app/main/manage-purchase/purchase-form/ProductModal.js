import { yupResolver } from "@hookform/resolvers/yup";
import { AppBar, Autocomplete, Button, Dialog, DialogActions, DialogContent, FormControl, FormControlLabel, Radio, RadioGroup, Slide, TextField, Toolbar, Typography } from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { showMessage } from "app/store/fuse/messageSlice";
import store from "app/store/index";
import dayjs from "dayjs";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import FuseCreateButton from "src/app/common/common-create-button/FuseCreateButton";
import DropdownPagination from "src/app/common/dropdown-pagination/DropdownPagination";
import apiService from "src/app/services/apiService/apiService";
import AppConfig from "src/utils/appConfig";
import { calculateExclusivePrice, calculateInclusivePrice, reverseCalculate } from "src/utils/calculateGSTPrice";
import { ProductDefaultValues, productSchema } from "./options";
import { Link } from "react-router-dom"
import FuseInformation from "src/app/common/information/FuseInformation";

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

function ProductModal({ user, show, setShow, products, setProducts, setPrevValue, clearPrevErrors, purchase_id, editProduct, sell_id, setEditProduct, }) {
    const [searchedText, setSearchedText] = useState('')
    const [barcodeUpdating, setBarcodeUpdating] = useState(false)
    const [debounceTime, setDebounceTime] = useState(null)
    const [hsnCodeOptions, setHsnCodeOptions] = useState([])
    const [hsnCodeLoading, setHsnCodeLoading] = useState(false)
    const [productOptions, setProductOptions] = useState([])
    const [productsLoading, setProductsLoading] = useState(false)
    const [page, setPage] = useState(1)
    const [totalPage, setTotalPage] = useState(0)
    const [productSearchedText, setProductSearchedText] = useState('')
    const [isUnsettledPurchase, setIsUnsettledPurchase] = useState(false)
    const { handleSubmit, control, setValue, getValues, watch, formState: { errors } }
        = useForm({ mode: 'onChange', defaultValues: ProductDefaultValues, resolver: yupResolver(productSchema) })

    useEffect(() => {
        const selectedStore = user?.data?.selected_store
        if (selectedStore?.is_exempted != 1 && selectedStore?.type_of_ownership == AppConfig.store_register_id) {
            setValue("isGstRequired", true)
        }
        if (editProduct?.product) {
            let purchase_price = 0
            let selling_price = 0
            if (editProduct?.product?.tax_type == 'inclusive') {
                purchase_price = parseFloat(editProduct?.product?.per_product_price) + parseFloat(editProduct?.product?.tax_value)
                setValue("amount", (parseFloat(purchase_price))?.toFixed(2))
            } else {
                setValue("amount", (parseFloat(editProduct?.product?.amount))?.toFixed(2))
            }
            if (editProduct?.product?.tax_type == 'inclusive') {
                selling_price = parseFloat(editProduct?.product?.selling_price) + parseFloat(editProduct?.product?.sell_tax_value)
                setValue("selling_price", selling_price?.toFixed(2))
            } else {
                setValue("selling_price", (parseFloat(editProduct?.product?.selling_price))?.toFixed(2))
            }
            const profit = editProduct?.product?.selling_price - editProduct?.product?.amount
            setValue("profit", profit?.toFixed(2))

            let per_unit_purchase_price = editProduct?.product?.per_unit_purchase_price
            let per_unit_selling_price = editProduct?.product?.per_unit_selling_price
            if (editProduct?.product?.tax_type == 'exclusive') {
                per_unit_purchase_price = calculateExclusivePrice(parseFloat(editProduct?.product?.per_unit_purchase_price), parseFloat(editProduct?.product?.tax?.id))
                per_unit_selling_price = calculateExclusivePrice(parseFloat(editProduct?.product?.per_unit_selling_price), parseFloat(editProduct?.product?.tax?.id))
            }
            setValue("per_unit_purchase_price", (parseFloat(per_unit_purchase_price))?.toFixed(2))
            setValue("per_unit_selling_price", (parseFloat(per_unit_selling_price))?.toFixed(2))
            setValue("product_id", editProduct?.product?.product_id)
            setValue("hsn_code", editProduct?.product?.hsn_code)
            setValue("tax", editProduct?.product?.tax)
            setValue("unit_id", editProduct?.product?.unit_id)
            setValue("cashback_type", editProduct?.product?.cashback_type)
            setValue("fix_cashback_amount", editProduct?.product?.fix_cashback_amount)
            setValue("per_product_price", editProduct?.product?.per_product_price)
            setValue("qty", editProduct?.product?.qty)
            setValue("tax_type", editProduct?.product?.tax_type)
            setValue("barcode_no", editProduct?.product?.barcode_no)
            setValue("batch_no", editProduct?.product?.batch_no || '')
            setValue("rack_no", editProduct?.product?.rack_no || '')
            setValue("floor_no", editProduct?.product?.floor_no || '')
            setValue("box_no", editProduct?.product?.box_no || '')
            setValue("row_no", editProduct?.product?.row_no || '')
            setValue("alert_stock", editProduct?.product?.alert_stock || 0)
            setValue("expiry_date", dayjs(editProduct?.product?.expiry_date))
            if (sell_id) {
                setValue("isSettle", true)
                setValue("settleQTY", editProduct?.product?.qty)
            }
        }
    }, [])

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

    function handleProductSelect(item) {
        setValue("amount", item?.price)
        setValue("selling_price", item?.selling_price)
        setValue("hsn_code", item?.hsn_code || '')
        setValue("barcode_no", item?.product_master?.barcode_no)
        setValue("unit_id", { id: item?.unit?.id || '', label: item?.unit?.name || '' })
        setIsUnsettledPurchase(item?.purchase_status ? false : true)
    }

    function calculatePerProductPrice() {
        const parsedAmount = parseFloat(getValues("amount"));
        const parsedQty = parseFloat(getValues("qty"));
        const parsedTax = parseFloat(getValues("tax.id")) || 0;
        const parsedSellingPrice = parseFloat(getValues("selling_price")) || 0
        const taxType = getValues("tax_type")

        let per_product_price = 0;
        let per_unit_purchase_price = 0;
        let per_unit_selling_price = 0;
        let tax_value = 0
        let sell_tax_value = 0
        if (taxType == 'exclusive') {
            per_product_price = isNaN(parsedAmount) || isNaN(parsedQty) ? 0 : calculateExclusivePrice(parsedAmount * parsedQty, parsedTax)
            per_unit_purchase_price = isNaN(parsedAmount) ? 0 : calculateExclusivePrice(parsedAmount, parsedTax)
            per_unit_selling_price = isNaN(parsedSellingPrice) ? 0 : calculateExclusivePrice(parsedSellingPrice, parsedTax)
            tax_value = parsedAmount * parsedTax / 100
            sell_tax_value = parsedSellingPrice * parsedTax / 100
        } else {
            per_product_price = isNaN(parsedAmount) || isNaN(parsedQty) ? 0 : reverseCalculate(parsedAmount * parsedQty, parsedTax)
            per_unit_purchase_price = isNaN(parsedAmount) ? 0 : reverseCalculate(parsedAmount, parsedTax)
            per_unit_selling_price = isNaN(parsedSellingPrice) ? 0 : reverseCalculate(parsedSellingPrice, parsedTax)
            tax_value = per_unit_purchase_price * parsedTax / 100
            sell_tax_value = per_unit_selling_price * parsedTax / 100
        }

        setValue("tax_value", tax_value || 0)
        setValue("sell_tax_value", sell_tax_value || 0)
        setValue("per_product_price", (parseFloat(per_product_price))?.toFixed(2));
        setValue("per_unit_purchase_price", (parseFloat(per_unit_purchase_price))?.toFixed(2))
        setValue("per_unit_selling_price", (parseFloat(per_unit_selling_price))?.toFixed(2))
        const profit = per_unit_selling_price - per_unit_purchase_price
        setValue("profit", (parseFloat(profit))?.toFixed(2))
    }

    function onSubmit(data) {
        const temp = [...products]
        if (editProduct?.product) {
            const updatedProducts = temp?.map(pro => {
                if (pro?.product_id?.id == Number(data?.product_id?.id)) {
                    return {
                        ...pro,
                        ...data,
                    }
                }
                return pro
            })
            let total = 0
            updatedProducts?.map(item => {
                if (item?.tax_type == 'inclusive') {
                    total += item?.amount * item?.qty
                } else {
                    total += calculateExclusivePrice(item?.amount * item?.qty, (parseFloat(item?.tax?.id) || 0))
                }
            })
            setPrevValue("total", total)
            setPrevValue("purchase_paid", total)
            setPrevValue("products", updatedProducts)
            setProducts(updatedProducts)
            clearPrevErrors("products")
            setEditProduct({ product: null, show: false })
        } else {
            temp.push(data)
            let total = 0
            temp.map(item => {
                if (item?.tax_type == 'inclusive') {
                    total += item?.amount * item?.qty
                } else {
                    total += calculateExclusivePrice(item?.amount * item?.qty, (parseFloat(item?.tax?.id) || 0))
                }
            })
            setPrevValue("total", total)
            setPrevValue("purchase_paid", total)
            setPrevValue("products", temp)
            setProducts(temp)
            clearPrevErrors("products")
            setShow(false)
        }
    }

    function searchHsnCode(searchedText) {
        if (debounceTime) {
            clearTimeout(debounceTime)
        }
        setDebounceTime(
            setTimeout(() => {
                if (!searchedText) {
                    setHsnCodeLoading(false)
                    setHsnCodeOptions([])
                    return
                } else if (searchedText?.length >= 3) {
                    apiService.searchHSNCode(searchedText).then(res => {
                        if (res?.code == 200) {
                            const temp = []
                            res?.data?.forEach(item => {
                                temp.push({ id: item?.code, label: item?.code })
                            })
                            setHsnCodeOptions(temp)
                        }
                    }).catch(error => console.log(error)).finally(() => setHsnCodeLoading(false))
                }
            }, 1000)
        )
    }

    function handleGetProducts() {
        const query = `?store_id=${user?.data?.selected_store?.id}&item_type=Product&page=${page}&search=${productSearchedText ?? ""}`
        if (debounceTime) {
            clearTimeout(debounceTime)
        }
        setDebounceTime(
            setTimeout(() => {
                apiService.getStoresProducts(query).then(res => {
                    if (res?.code == 200) {
                        const temp = []
                        res?.data?.data?.forEach(elem => {
                            temp.push({ id: elem?.id, label: elem?.name, price: elem?.price, selling_price: elem?.selling_price, tax: elem?.tax, stock: elem?.product_stock?.total_qty || 0, purchase_item_id: elem?.purchase_item_id, hsn_code: elem?.hsn_code || '', barcode_no: elem?.master_product?.barcode_no, product_master: elem?.master_product, unit: elem?.unit, purchase_status: elem?.purchase_status })
                        })
                        setProductOptions(temp)
                        setTotalPage(res?.data?.last_page)
                    }
                }).catch(error => console.log(error)).finally(() => setProductsLoading(false))
            }, 1000)
        )
    }

    useEffect(() => {
        handleGetProducts()
    }, [page, productSearchedText])

    function loadMoreProducts() {
        const listboxNode = event.currentTarget;
        if (listboxNode.scrollTop + listboxNode.clientHeight === listboxNode.scrollHeight) {
            if (page < totalPage) {
                setPage(page + 1)
            }
        } else if (listboxNode.scrollTop === 0) {
            if (page > 1) {
                setPage(page - 1);
            }
        }
    }

    return (
        <Dialog
            open={show}
            TransitionComponent={Transition}
            keepMounted
            onClose={() => {
                setEditProduct({ product: null, show: false })
                setShow(false)
            }}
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
                            name="product_id"
                            defaultValue=""
                            control={control}
                            render={({ field: { onChange, value } }) => (
                                <Autocomplete
                                    ListboxProps={{
                                        onScroll: (event) => loadMoreProducts(event),
                                        style: {
                                            maxHeight: 200,
                                            overflowY: 'auto'
                                        }
                                    }}
                                    className="w-full"
                                    loading={productsLoading}
                                    options={productOptions}
                                    onChange={(event, item) => {
                                        onChange(item)
                                        handleProductSelect(item)
                                    }}
                                    readOnly={(purchase_id || sell_id) ? true : false}
                                    onInputChange={(event, newInputValue) => {
                                        setProductsLoading(true)
                                        setPage(1)
                                        if (event?.target?.value == newInputValue) {
                                            setProductSearchedText(newInputValue)
                                        }
                                    }}
                                    value={value}
                                    filterOptions={(options) => options}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            label={"Product/Scan Barcode"}
                                            errors={Boolean(errors?.product_id)}
                                            helperText={errors?.product_id?.id?.message}
                                            autoFocus
                                        />
                                    )}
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
                                    errors={Boolean(errors?.unit_id)}
                                    helperText={errors?.unit_id?.id?.message}
                                />
                            )}
                        />
                        <FuseCreateButton title={"Create Unit"} url={"/apps/units/form"} />
                    </div>

                    <div>
                        <Controller
                            name={"amount"}
                            defaultValue=""
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    label="Purchase Price"
                                    type="number"
                                    variant="outlined"
                                    className="w-full"
                                    onChange={(e) => {
                                        field.onChange(e);
                                        calculatePerProductPrice();
                                    }}
                                    InputProps={{
                                        readOnly: purchase_id ? true : false
                                    }}
                                    error={Boolean(errors?.amount)}
                                    helperText={errors?.amount?.message}
                                />
                            )}
                        />
                        {watch("amount") && watch("tax_type") == 'inclusive' && (
                            <Typography className="mt-5 text-sm font-medium">
                                Per unit price = {watch("per_unit_purchase_price")}
                            </Typography>
                        )}

                        <FormControl disabled={purchase_id ? true : false}>
                            <RadioGroup
                                row
                                aria-labelledby="demo-row-radio-buttons-group-label"
                                name="row-radio-buttons-group"
                                defaultValue="inclusive"
                                onChange={(e) => {
                                    setValue("tax_type", e.target.value)
                                    calculatePerProductPrice()
                                }}
                            >
                                <FormControlLabel value="inclusive" control={<Radio />} label={
                                    <div className="text-sm">Inclusive GST</div>
                                } />
                                <FormControlLabel value="exclusive" control={<Radio />} label={
                                    <div className="text-sm">Exclusive GST</div>
                                } />
                            </RadioGroup>
                        </FormControl>
                    </div>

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
                                    readOnly={purchase_id ? true : false}
                                    resource={`tax?store_id=${user?.data?.selected_store?.id}`}
                                    errors={Boolean(errors?.tax?.id)}
                                    helperText={errors?.tax?.id?.message}
                                />
                            )}
                        />
                        <FuseCreateButton title={"Create Tax"} url={"/apps/tax/form"} />
                    </div>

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
                                InputProps={{
                                    readOnly: purchase_id ? true : false
                                }}
                                error={Boolean(errors?.qty)}
                                helperText={errors?.qty?.message}
                            />
                        )}
                    />

                    <Controller
                        name={"per_product_price"}
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label="Purchase Billing Price"
                                type="number"
                                variant="outlined"
                                InputProps={{
                                    readOnly: true
                                }}
                                error={Boolean(errors?.per_product_price)}
                                helperText={errors?.per_product_price?.message}
                            />
                        )}
                    />

                    <div>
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
                                    onChange={(e) => {
                                        field.onChange(e)
                                        calculatePerProductPrice()
                                    }}
                                    InputProps={{
                                        readOnly: purchase_id ? true : false
                                    }}
                                    error={Boolean(errors?.selling_price)}
                                    helperText={errors?.selling_price?.message}
                                />
                            )}
                        />
                        {watch("selling_price") && watch("tax_type") == 'inclusive' && (
                            <Typography className="mt-5 text-sm font-medium">
                                Per unit price = {watch("per_unit_selling_price")}
                            </Typography>
                        )}
                    </div>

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
                                InputProps={{
                                    readOnly: true
                                }}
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
                                    error={Boolean(errors?.fix_cashback_amount)}
                                    helperText={errors?.fix_cashback_amount?.message}
                                />
                            )}
                        />

                        <FormControl>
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
                                    <Typography className="text-sm">Fixed</Typography>
                                } />
                                <FormControlLabel value="Percent" control={<Radio />} label={
                                    <Typography className="text-sm">In Percent</Typography>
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
                                error={Boolean(errors?.alert_stock)}
                                helperText={errors?.alert_stock?.message}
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
                                    className="w-full"
                                    variant="outlined"
                                    InputProps={{
                                        readOnly: true
                                    }}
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
                                        className="w-full"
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

                    <Controller
                        name="hsn_code"
                        defaultValue=""
                        control={control}
                        render={({ field: { onChange, value } }) => (
                            <Autocomplete
                                loading={hsnCodeLoading}
                                options={hsnCodeOptions}
                                onChange={(event, item) => {
                                    onChange(item)
                                }}
                                value={value}
                                onInputChange={(event, newInputValue) => {
                                    setHsnCodeLoading(true)
                                    searchHsnCode(newInputValue)
                                }}
                                className="w-full"
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        label={"Search HSN Code (Optional"}
                                        fullWidth
                                        error={!!errors?.hsn_code?.id}
                                        helperText={errors?.hsn_code?.id ? errors?.hsn_code?.id?.message : null}
                                    />
                                )}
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
                <Typography className="my-10 font-medium">
                    Product Placing Position In Stock
                </Typography>
                <div className="grid md:grid-cols-3 gap-10 py-10">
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
                                error={Boolean(errors?.batch_no)}
                                helperText={errors?.batch_no?.message}
                            />
                        )}
                    />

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
                                error={Boolean(errors?.box_no)}
                                helperText={errors?.box_no?.message}
                            />
                        )}
                    />
                </div>

                {isUnsettledPurchase && (
                    <Typography className="mt-5 text-red-600">
                        This product already exists in your unsettled purchase history.
                        <Link
                            to="/apps/manage-purchase/list"
                            className="ml-4 text-primary-500 hover:underline"
                        >
                            Click here
                        </Link> to settle.
                    </Typography>
                )}
            </DialogContent>
            <DialogActions>
                <Button onClick={() => {
                    if (editProduct.product) {
                        setEditProduct({ product: null, show: false })
                    } else {
                        setShow(false)
                    }
                }}>
                    Cancel
                </Button>
                <Button
                    variant="contained"
                    color="secondary"
                    disabled={Boolean(isUnsettledPurchase)}
                    onClick={handleSubmit(onSubmit)}
                >
                    Add
                </Button>
            </DialogActions>
        </Dialog>
    )
}

export default ProductModal