import { useForm, Controller } from "react-hook-form";
import { Dialog, DialogContent, Autocomplete, AppBar, Toolbar, FormControl, Checkbox, FormGroup, FormControlLabel, Typography, Radio, RadioGroup, DialogActions, TextField, Button, Slide } from "@mui/material"
import React, { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { yupResolver } from "@hookform/resolvers/yup";
import FuseCreateButton from "src/app/common/common-create-button/FuseCreateButton";
import DropdownPagination from "src/app/common/dropdown-pagination/DropdownPagination";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { ProductDefaultValues, productSchema } from "./options";
import { showMessage } from "app/store/fuse/messageSlice";
import store from "app/store/index";
import apiService from "src/app/services/apiService/apiService";
import dayjs from "dayjs";
import { calculateExclusivePrice, reverseCalculate } from "src/utils/calculateGSTPrice";
import ProductPlacing from "./ProductPlacing";
import IMEINumbers from "./IMEINumbers";

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

function ProductModal({ t, user, show, setShow, products, setProducts, setPrevValue, clearPrevErrors, purchase_id, editProduct, sell_id, setEditProduct, }) {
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
    const [isDuplicateSerail, setIsDuplicateSerial] = useState(false)
    const { handleSubmit, reset, control, setValue, getValues, watch, formState: { errors } }
        = useForm({ mode: 'onChange', defaultValues: ProductDefaultValues, resolver: yupResolver(productSchema) })

    function handleUpdateBarcode() {
        setBarcodeUpdating(true)
        const payload = new FormData()
        payload.append("master_product_id", watch("master_product_id"))
        payload.append("barcode_no", watch("new_barcode_no"))
        apiService.updateBarcode(payload).then(res => {
            if (res?.code == 200) {
                setValue(`barcode_no`, watch("new_barcode_no"))
                store.dispatch(showMessage({ message: res?.message, variant: 'success' }))
            }
        }).catch(error => console.log(error)).finally(() => setBarcodeUpdating(false))
    }

    function handleProductSelect(item) {
        setValue("barcode_no", item?.barcode_no || "")
        setValue("master_product_id", item?.master_product_id)
        setValue("amount", item?.price)
        setValue("selling_price", item?.selling_price)
        setValue("hsn_code", item?.hsn_code || '')
        setValue("unit_id", { id: item?.unit?.id || '', label: item?.unit?.name || '' })
        if (item?.tax) {
            setValue("tax", { id: item?.tax, label: item?.tax })
        }
        setValue("tax_type", item?.tax_type || "inclusive")
        setIsUnsettledPurchase(item?.purchase_status ? false : true)
        calculatePerProductPrice()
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
        let profit = 0
        if (taxType == 'exclusive') {
            per_product_price = isNaN(parsedAmount) || isNaN(parsedQty) ? 0 : calculateExclusivePrice(parsedAmount * parsedQty, parsedTax)
            per_unit_purchase_price = isNaN(parsedAmount) ? 0 : calculateExclusivePrice(parsedAmount, parsedTax)
            per_unit_selling_price = isNaN(parsedSellingPrice) ? 0 : calculateExclusivePrice(parsedSellingPrice, parsedTax)
            tax_value = parsedAmount * parsedTax / 100
            sell_tax_value = parsedSellingPrice * parsedTax / 100
            profit = parsedSellingPrice - parsedAmount
        } else {
            per_product_price = isNaN(parsedAmount) || isNaN(parsedQty) ? 0 : reverseCalculate(parsedAmount * parsedQty, parsedTax)
            per_unit_purchase_price = isNaN(parsedAmount) ? 0 : reverseCalculate(parsedAmount, parsedTax)
            per_unit_selling_price = isNaN(parsedSellingPrice) ? 0 : reverseCalculate(parsedSellingPrice, parsedTax)
            tax_value = per_unit_purchase_price * parsedTax / 100
            sell_tax_value = per_unit_selling_price * parsedTax / 100
            profit = per_unit_selling_price - per_unit_purchase_price
        }

        setValue("tax_value", tax_value || 0)
        setValue("sell_tax_value", sell_tax_value || 0)
        setValue("per_product_price", (parseFloat(per_product_price))?.toFixed(2));
        setValue("per_unit_purchase_price", (parseFloat(per_unit_purchase_price))?.toFixed(2))
        setValue("per_unit_selling_price", (parseFloat(per_unit_selling_price))?.toFixed(2))
        setValue("profit", (parseFloat(profit))?.toFixed(2))
    }

    function handleQuantityChange() {
        setValue("imei_no", [])
        const quantity = getValues("qty")
        const updatedIMEINumbers = Array.from({ length: quantity }, () => ({ no: '' }));
        setValue('imei_no', updatedIMEINumbers);
    }

    function onSubmit(data) {
        const temp = [...products]
        if (editProduct?.product) {
            const updatedProducts = temp?.map((pro, index) => {
                if (pro?.product_id?.id == Number(data?.product_id?.id) && data?.proIndex == index) {
                    return {
                        ...pro,
                        ...data,
                        is_edited: true
                    }
                }
                return pro
            })

            if (!purchase_id) {
                let total = 0
                updatedProducts?.map(item => {
                    const taxValue = item?.tax_value ? item?.tax_value : 0
                    const price = parseFloat(item?.per_unit_purchase_price) + parseFloat(taxValue)
                    total += (parseFloat(price))?.toFixed(2) * item?.qty
                })
                setPrevValue("total", total)
                setPrevValue("purchase_paid", (parseFloat(total)?.toFixed(2)) || 0)
            }

            setPrevValue("products", updatedProducts)
            setProducts(updatedProducts)
            clearPrevErrors("products")
            setEditProduct({ product: null, show: false })
        } else {
            let productFound = false;

            if (!data?.is_imei) {
                temp.forEach(item => {
                    if (item?.product_id?.id == data?.product_id?.id && item?.imei == '') {
                        item.qty += data?.qty;
                        productFound = true;
                    }
                });

                if (!productFound) {
                    temp.push({ ...data, imei: '' })
                }
            } else {
                data?.imei_no?.forEach(item => {
                    temp.push({
                        ...data,
                        qty: 1,
                        imei: item?.no,
                    })
                })
            }

            if (!purchase_id) {
                let total = 0
                temp?.forEach(item => {
                    const taxValue = item?.tax_value ? item?.tax_value : 0
                    let price = parseFloat(item?.per_unit_purchase_price)
                    if (item?.tax_type == "inclusive") {
                        price = parseFloat(item?.per_unit_purchase_price) + parseFloat(taxValue)
                    }
                    total += (parseFloat(price))?.toFixed(2) * item?.qty
                })
                setPrevValue("total", total)
                setPrevValue("purchase_paid", (parseFloat(total))?.toFixed(2) || 0)
            }

            setPrevValue("products", temp)
            setProducts(temp)
            setShow(false)
            reset()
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
                            const last_purchase = elem?.purchase_item?.[elem?.purchase_item?.length - 1]
                            const tax_type = last_purchase?.tax_type
                            const tax_value = last_purchase?.tax_value || 0
                            const sell_tax_value = last_purchase?.sell_tax_value || 0

                            let purchase_price = 0
                            let selling_price = 0
                            if (tax_type == "inclusive") {
                                purchase_price = parseFloat(last_purchase?.per_product_price) + parseFloat(tax_value)
                                selling_price = parseFloat(last_purchase?.selling_price) + parseFloat(sell_tax_value)
                            } else {
                                purchase_price = last_purchase?.per_product_price
                                selling_price = last_purchase?.selling_price
                            }

                            temp.push({
                                id: elem?.id,
                                label: elem?.name,
                                price: purchase_price,
                                selling_price: selling_price,
                                tax: last_purchase?.tax || 0,
                                tax_type: last_purchase?.tax_type,
                                stock: elem?.product_stock?.total_qty || 0,
                                purchase_item_id: elem?.purchase_item_id,
                                hsn_code: elem?.hsn_code || '',
                                master_product_id: elem?.master_product?.id,
                                barcode_no: elem?.master_product?.barcode_no,
                                product_master: last_purchase?.master_product,
                                unit: elem?.unit,
                                purchase_status: elem?.purchase_status,
                            })
                        })
                        setProductOptions(temp)
                        setTotalPage(res?.data?.last_page)
                    }
                }).catch(error => console.log(error)).finally(() => setProductsLoading(false))
            }, 1000)
        )
    }

    useEffect(() => {
        setValue("isGstRequired", true)
        if (editProduct?.product) {
            const editPro = editProduct?.product
            if (editPro?.tax_type == "inclusive") {
                const purchaseprice = parseFloat(editPro?.per_unit_purchase_price) + parseFloat(editPro?.tax_value)
                setValue("amount", (parseFloat(purchaseprice))?.toFixed(2))
                const sellingprice = parseFloat(editPro?.per_unit_selling_price) + parseFloat(editPro?.sell_tax_value)
                setValue("selling_price", (parseFloat(sellingprice))?.toFixed(2))
                if (sell_id) {
                    setValue("settlePrice", purchaseprice)
                }
            } else {
                setValue("amount", (parseFloat(editPro?.amount))?.toFixed(2))
                setValue("selling_price", (parseFloat(editPro?.selling_price))?.toFixed(2))
                if (sell_id) {
                    setValue("settlePrice", editPro?.amount)
                }
            }

            if (editPro?.tax_type == "inclusive") {
                const purchasebilling = (parseFloat(editPro?.per_unit_purchase_price) + parseFloat(editPro?.tax_value || 0)) * editPro?.qty
                setValue("per_product_price", parseFloat(purchasebilling || 0)?.toFixed(2))
            } else {
                const purchasebilling = parseFloat(editPro?.per_unit_purchase_price) * editPro?.qty
                setValue("per_product_price", parseFloat(purchasebilling || 0)?.toFixed(2))
            }

            setValue("per_unit_purchase_price", (parseFloat(editPro?.per_unit_purchase_price))?.toFixed(2))
            setValue("per_unit_selling_price", (parseFloat(editPro?.per_unit_selling_price))?.toFixed(2))

            const profit = parseFloat(editPro?.per_unit_selling_price) - parseFloat(editPro?.per_unit_purchase_price)
            setValue("profit", (parseFloat(profit))?.toFixed(2) || 0)

            setValue("master_product_id", editPro?.master_product_id)
            setValue("product_id", editPro?.product_id)
            setValue("hsn_code", editPro?.hsn_code)
            setValue("tax", editPro?.tax)
            setValue("unit_id", editPro?.unit_id)
            setValue("cashback_type", editPro?.cashback_type)
            setValue("fix_cashback_amount", editPro?.fix_cashback_amount)
            setValue("qty", editPro?.qty)
            setValue("tax_type", editPro?.tax_type)
            
            setValue("barcode_no", editPro?.barcode_no)
            setValue("batch_no", editPro?.batch_no || '')
            setValue("rack_no", editPro?.rack_no || '')
            setValue("floor_no", editPro?.floor_no || '')
            setValue("box_no", editPro?.box_no || '')
            setValue("row_no", editPro?.row_no || '')
            setValue("alert_stock", editPro?.alert_stock || 0)
            if (editPro?.expiry_date) {
                setValue("expiry_date", dayjs(editPro?.expiry_date))
            }
            if (sell_id) {
                setValue("isSettle", true)
                setValue("settleQTY", Number(editPro?.qty))
            }
            if (editPro?.imei) {
                setValue("imei", editPro?.imei)
            }
            setValue("proIndex", editPro?.proIndex)
        }
    }, [])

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
                        {t("ADDPRODUCTS")}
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
                                            label={t("PRODUCTSCANBARCODE")}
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
                                    label={t("UNIT")}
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
                        <FuseCreateButton title={t("CREATEUNIT")} url={"/apps/units/form"} />
                    </div>

                    <div>
                        <Controller
                            name={"amount"}
                            defaultValue=""
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    label={t("PURCHASEPRICE")}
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
                        {watch("amount") && (
                            <Typography className="mt-5 text-sm font-medium">
                                {t("PERUNITPRICE")} = {watch("per_unit_purchase_price") || 0}
                            </Typography>
                        )}

                        <FormControl disabled={(sell_id || purchase_id) ? true : false}>
                            <RadioGroup
                                row
                                className="flex-nowrap"
                                aria-labelledby="demo-row-radio-buttons-group-label"
                                name="row-radio-buttons-group"
                                defaultValue="inclusive"
                                onChange={(e) => {
                                    setValue("tax_type", e.target.value)
                                    calculatePerProductPrice()
                                }}
                                value={watch("tax_type")}
                            >
                                <FormControlLabel value="inclusive" control={<Radio />} label={
                                    <div className="text-sm"> {t("INCLUSIVEGST")} </div>
                                } />
                                <FormControlLabel value="exclusive" control={<Radio />} label={
                                    <div className="text-sm"> {t("EXCLUSIVEGST")} </div>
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
                                    label={t("TAX")}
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
                        <FuseCreateButton title={t("CREATETAX")} url={"/apps/tax/form"} />
                    </div>

                    <Controller
                        name={"qty"}
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label={t("QUANTITY")}
                                type="number"
                                variant="outlined"
                                onChange={(e) => {
                                    field.onChange(e);
                                    calculatePerProductPrice();
                                    handleQuantityChange()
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
                                label={t("PURCHASEBILLINGPRICE")}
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
                                    label={t("SELLINGPRICE")}
                                    type="number"
                                    variant="outlined"
                                    className="w-full"
                                    onChange={(e) => {
                                        field.onChange(e)
                                        calculatePerProductPrice()
                                    }}
                                    error={Boolean(errors?.selling_price)}
                                    helperText={errors?.selling_price?.message}
                                />
                            )}
                        />
                        {watch("selling_price") && (
                            <Typography className="mt-5 text-sm font-medium">
                                {t("PERUNITPRICE")} = {watch("per_unit_selling_price") || 0}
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
                                label={t("PROFIT")}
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
                                    label={watch("cashback_type") == 'Fixed' ? t("FIXCASHBACKINFLAT") : t("FIXCASHBACKINPERCENT")}
                                    type="number"
                                    variant="outlined"
                                    className="w-full"
                                    error={Boolean(errors?.fix_cashback_amount)}
                                    helperText={errors?.fix_cashback_amount?.message}
                                />
                            )}
                        />

                        <FormControl>
                            <Controller
                                name="cashback_type"
                                control={control}
                                defaultValue={watch("cashback_type")}
                                render={({ field: { onChange, value } }) => (
                                    <RadioGroup
                                        row
                                        className="flex-nowrap"
                                        aria-labelledby="demo-row-radio-buttons-group-label"
                                        value={value}
                                        onChange={(e) => {
                                            onChange(e.target.value);
                                            setValue("fix_cashback_amount", '');
                                        }}
                                    >
                                        <FormControlLabel
                                            value="Fixed"
                                            control={<Radio />}
                                            label={
                                                <Typography
                                                    className="text-sm">
                                                    {t("FIXED")}
                                                </Typography>
                                            } />
                                        <FormControlLabel
                                            value="Percent"
                                            control={<Radio />}
                                            label={
                                                <Typography className="text-sm">
                                                    {t("INPERCENT")}
                                                </Typography>
                                            }
                                        />
                                    </RadioGroup>
                                )}
                            />
                        </FormControl>
                    </div>

                    <Controller
                        name={"alert_stock"}
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label={t("ALERSTOCK")}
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
                                    label={t("BARCODENUMBER")}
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
                                        label={t("BARCODENUMBER")}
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
                                    {t("UPDATE")}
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
                                    if (event?.target?.value == newInputValue) {
                                        setHsnCodeLoading(true)
                                        searchHsnCode(newInputValue)
                                    }
                                }}
                                className="w-full"
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        label={t("SEARCHHSNCODEOPTIONAL")}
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
                                        label={t("EXPIRYDATE")}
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

                {(!purchase_id && !sell_id) && (
                    <Controller
                        name="is_imei"
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                            <FormGroup {...field}>
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            size="small"
                                            onChange={(e) => {
                                                field.onChange(e)
                                                if (e.target.checked) {
                                                    handleQuantityChange()
                                                } else {
                                                    setValue("imei_no", [])
                                                }
                                            }}
                                        />
                                    }
                                    label={t("ENTERIMEI")}
                                />
                            </FormGroup>
                        )}
                    />
                )}
                {watch("is_imei") && (
                    <IMEINumbers
                        t={t}
                        watch={watch}
                        errors={errors}
                        control={control}
                        products={products}
                        isDuplicateSerail={isDuplicateSerail}
                        setIsDuplicateSerial={setIsDuplicateSerial}
                    />
                )}

                <ProductPlacing
                    t={t}
                    errors={errors}
                    control={control}
                />

                {isUnsettledPurchase && (
                    <Typography className="mt-5 text-red-600">
                        {t("SETTLEPRODUCTMSG")}
                        <Link
                            to="/apps/manage-purchase/list"
                            className="ml-4 text-primary-500 hover:underline"
                        >
                            {t("CLICKHERE")}
                        </Link> {t("TOSETTLE")}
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
                    {t("CANCEL")}
                </Button>
                <Button
                    variant="contained"
                    color="secondary"
                    onClick={handleSubmit(onSubmit)}
                    disabled={Boolean(isUnsettledPurchase) || Boolean(isDuplicateSerail)}
                >
                    {t("ADD")}
                </Button>
            </DialogActions>
        </Dialog>
    )
}

export default ProductModal