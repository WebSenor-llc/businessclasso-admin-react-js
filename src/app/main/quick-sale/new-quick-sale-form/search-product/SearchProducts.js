import { yupResolver } from "@hookform/resolvers/yup"
import { useEffect, useState } from "react"
import { useForm, Controller } from "react-hook-form"
import { Autocomplete, TextField, Typography, Button, CircularProgress, FormControl, FormControlLabel, Radio, RadioGroup } from "@mui/material"
import * as yup from "yup"
import apiService from "src/app/services/apiService/apiService"
import FuseSvgIcon from "@fuse/core/FuseSvgIcon"
import store from "app/store/index"
import DropdownPagination from "src/app/common/dropdown-pagination/DropdownPagination"
import calculateTotalSellPrice from "src/utils/calculateTotalSellPrice"
import { calculateExclusivePrice, reverseCalculate } from "src/utils/calculateGSTPrice"

const schema = yup.object().shape({
    product: yup.object({ label: yup.string().required("Please select product.") }),
    qty: yup.number().required("Quantity is required.").
        typeError("Quantity is required.").min(1, "Quantity should not be in negative."),
    price: yup.number().required("Selling price is required.").
        typeError("Selling price is required.").min(1, "Selling price should not be in negative."),
    tax: yup.number().required("Tax is required.").typeError("Tax is required.")
        .min(1, "Tax can not be less than 1.").max(100, "Tax can not be greater than 100."),
    // tax: yup.number().when("isTaxRequired", {
    //     is: true,
    //     then: () => yup.number().required("Tax is required.").typeError("Tax is required.")
    //         .min(1, "Tax can not be less than 1.").max(100, "Tax can not be greater than 100."),
    //     // otherwise: () => yup.number()
    // }),
    unit: yup.object().when("isUnitRequired", {
        is: true,
        then: () => yup.object({
            label: yup.string().required("Please select unit."),
        })
    }),
    cashback: yup.number().nullable().transform((value, orignalValue) => (orignalValue === '' ? null : value))
        .when('cashback_type', {
            is: 'Percent',
            then: () => yup.number().nullable()
                .transform((value, orignalValue) => (orignalValue === '' ? null : value))
                .max(100, 'Cashback must not be greater than 100.'),
        }).min(1, 'Cashback must not be negative')
        .test("fixCashbackAmount", "Cashback amount must not be greater than selling price.", function (value) {
            const selling_price = this.parent.price
            if (value !== null && selling_price !== null && value > selling_price) {
                return this.createError({ message: 'Cashback amount cannot be greater than selling price.' });
            }
            return true;
        }),
})

function SearchProducts({ t, itemType, products, setProducts, setPrevValue, prevErrors, isTaxRequired }) {
    const { user } = store.getState()
    const [productOptions, setProductOptions] = useState([])
    const [productLoading, setProductLoading] = useState(false)
    const [isProductAdding, setIsProductAdding] = useState(false)
    const [debounceTimer, setDebounceTimer] = useState(null)
    const { handleSubmit, control, watch, reset, getValues, setValue, formState: { errors } } =
        useForm({
            mode: 'onChange', defaultValues: {
                product: { id: '', label: '' }, unit: { id: '', label: '' },
                tax_type: "inclusive", cashback_type: 'Fixed'
            }, resolver: yupResolver(schema)
        })

    useEffect(() => {
        if (itemType == 'Product') {
            setValue("isUnitRequired", true)
        } else {
            setValue("isUnitRequired", false)
        }
    }, [itemType])

    useEffect(() => {
        reset()
        setValue("isTaxRequired", isTaxRequired)
    }, [isTaxRequired])

    function searchProducts(searchText) {
        if (debounceTimer) {
            clearTimeout(debounceTimer)
        }
        const timer = setTimeout(() => {
            if (!searchText) {
                setProductOptions([])
                setProductLoading(false)
                return
            }
            apiService.searchMasterProduct(user?.data?.selected_store?.id, searchText, itemType).then(res => {
                if (res?.code == 200) {
                    if (res?.data?.length > 0) {
                        const tempProducts = []
                        res?.data?.map(product => {
                            const purchase_item_length = product?.store_product?.[0]?.purchase_item_all?.length
                            const last_purchase = product?.store_product?.[0]?.purchase_item_all?.[purchase_item_length - 1]
                            tempProducts.push({
                                id: product?.type == "Product" ? last_purchase?.product_id : product?.id,
                                label: product?.name,
                                barcode_no: product?.barcode_no,
                                qty: 1,
                                tax: last_purchase?.tax || 0,
                                isTaxEditable: last_purchase?.tax ? false : true,
                                purchase_item: product?.store_product?.[0]?.purchase_item_all,
                                purchase_item_id: last_purchase?.id,
                                cashback: last_purchase?.fix_cashback_amount,
                                cashback_type: last_purchase?.cashback_type,
                                stock: Number(product?.store_product?.[0]?.total_qty),
                                unit: { id: last_purchase?.unit_data?.id, label: last_purchase?.unit_data?.name },
                                item_type: product?.type,
                                tax_type: last_purchase?.tax_type
                            })
                        })
                        setProductOptions(tempProducts)

                        if (res?.data?.length == 1) {
                            const store_product = res?.data?.[0]?.store_product?.[0]
                            const purchase_item_length = store_product.purchase_item_all?.length
                            const last_purchase = store_product.purchase_item_all?.[purchase_item_length - 1]
                            if (last_purchase?.product_id) {
                                const product = {
                                    id: res?.data?.[0]?.type == "Product" ? last_purchase?.product_id : res?.data?.[0]?.id,
                                    label: res?.data?.[0]?.name,
                                    barcode_no: res?.data?.[0]?.barcode_no,
                                    qty: 1,
                                    tax: last_purchase?.tax || 0,
                                    isTaxEditable: last_purchase?.tax ? false : true,
                                    purchase_item: store_product?.purchase_item_all,
                                    purchase_item_id: last_purchase?.id,
                                    cashback: last_purchase?.fix_cashback_amount,
                                    cashback_type: last_purchase?.cashback_type,
                                    stock: Number(store_product?.total_qty),
                                    unit: { id: last_purchase?.unit_data?.id || '', label: last_purchase?.unit_data?.name || '' },
                                    item_type: res?.data?.[0]?.type,
                                    tax_type: last_purchase?.tax_type
                                }
                                handleSelectProduct(product)
                            } else if (res?.data?.[0]?.store_product?.length && !last_purchase?.length) {
                                setValue("product", { id: store_product?.id, label: store_product?.name })
                            }
                        }
                    } else {
                        setValue("product", { id: '', label: searchText })
                    }
                }
            }).catch(error => console.log(error)).finally(() => setProductLoading(false))
        }, 1000)
        setDebounceTimer(timer)
    }

    function handleSelectProduct(data) {
        const temp = [...products]
        if (data?.purchase_item?.length) {
            const isProductExistIndex = products?.findIndex(p => p?.product?.id == data?.id)
            if (isProductExistIndex != -1) {
                const tax = temp?.[isProductExistIndex]?.tax || 0
                const selling_price = temp?.[isProductExistIndex]?.price
                const taxAmount = selling_price * tax / 100

                temp[isProductExistIndex].qty += 1
                if (temp[isProductExistIndex]?.tax_type == 'inclusive') {
                    temp[isProductExistIndex].amount = temp[isProductExistIndex].qty * selling_price
                } else {
                    temp[isProductExistIndex].amount += parseFloat(temp?.[isProductExistIndex]?.price) + parseFloat(taxAmount)
                }
            } else {
                const last_purchase = data?.purchase_item?.[data?.purchase_item?.length - 1]
                const tax = last_purchase?.tax || 0
                const taxPrice = (last_purchase?.selling_price * tax) / 100;
                const totalAmountWithTax = last_purchase?.selling_price + taxPrice

                const tax_value = last_purchase?.sell_tax_value || 0
                const purchase_price = calculateTotalSellPrice(parseFloat(last_purchase?.per_product_price), last_purchase?.tax, last_purchase?.tax_type)
                // const selling_price = calculateTotalSellPrice(last_purchase?.selling_price, last_purchase?.tax, last_purchase?.tax_type)
                let selling_price = last_purchase?.selling_price
                if (last_purchase?.tax_type == "inclusive") {
                    selling_price = parseFloat(last_purchase?.selling_price) + parseFloat(tax_value)
                }

                temp.push({
                    product: { id: data?.id, label: data?.label },
                    barcode_no: data?.barcode_no,
                    // price: last_purchase?.selling_price,
                    price: selling_price?.toFixed(2),
                    per_unit_selling_price: last_purchase?.selling_price,
                    // purchase_price: last_purchase?.per_product_price,
                    purchase_price: purchase_price?.toFixed(2),
                    purchase_item_id: last_purchase?.id,
                    per_unit_purchase_price: last_purchase?.per_product_price,
                    profit: last_purchase?.selling_price - last_purchase?.per_product_price,
                    qty: 1,
                    tax: 0,
                    // amount: totalAmountWithTax,
                    amount: last_purchase?.tax_type == 'inclusive' ? selling_price?.toFixed(2) : totalAmountWithTax,
                    cashback_type: last_purchase?.cashback_type,
                    cashback: last_purchase?.fix_cashback_amount != 0 ? last_purchase?.fix_cashback_amount : '',
                    tax: last_purchase?.tax || 0,
                    tax_type: last_purchase?.tax_type,
                    tax_value,
                    isTaxEditable: last_purchase?.tax ? false : true,
                    unit: { id: data?.unit?.id || '', label: data?.unit?.label || '' },
                    item_type: data?.item_type
                })
            }
            let total = 0
            temp.map(item => total += parseFloat(item?.amount))
            setProducts(temp)
            setPrevValue("products", temp)
            setPrevValue("sale_total", (parseFloat(total))?.toFixed(2))
            setPrevValue("payable_amount", (parseFloat(total))?.toFixed(2))
            setProductOptions([])
            reset()
        } else {
            return
        }
    }

    function handleAmountCalculate() {
        const qty = Number(getValues("qty"))
        let price = parseFloat(getValues("price"))
        const tax = parseFloat(getValues("tax")) || 0
        const tax_type = getValues("tax_type")

        let total = 0
        let tax_value = 0

        if (tax_type == "inclusive") {
            const inclusivePrice = reverseCalculate(price, tax)
            tax_value = inclusivePrice * tax / 100
            total = price * qty
        } else {
            const exclusivePrice = calculateExclusivePrice(price, tax)
            tax_value = price * tax / 100
            total = exclusivePrice * qty
        }
        
        setValue("amount", parseFloat(total)?.toFixed(2))
        setValue("tax_value", parseFloat(tax_value)?.toFixed(2) || 0)
    }

    function handleCreateUnit(response, data) {
        const _payload = new FormData()
        _payload.append("store_id", user?.data?.selected_store?.id)
        _payload.append("unit[0][name]", data?.unit?.label)
        _payload.append("unit[0][short_name]", data?.unit?.label)
        _payload.append(`unit[0][status]`, "Active")
        apiService.createUnits(_payload).then(res => {
            if (res?.data?.code == 200) {
                const newObj = { ...data, unit: { id: res?.data?.data?.id, label: res?.data?.data?.name } }
                updateProductWithUnit(response, newObj)
            }
        }).catch(error => {
            console.log(error)
            setIsProductAdding(false)
        })
    }

    function updateProductWithUnit(response, data) {
        const _payload = new FormData()
        _payload.append("product_id", response?.id)
        _payload.append("unit_id", data?.unit?.id)
        apiService.productUnitUpdate(_payload).then(res => {
            if (res?.code == 200) {
                let tempProducts = [...products]
                let foundIndex = tempProducts?.findIndex(product => product?.product?.id == response?.id);
                if (foundIndex !== -1) {
                    // Product with same ID found, update quantity and amount
                    tempProducts[foundIndex].qty += data?.qty;
                    // tempProducts[foundIndex].amount = tempProducts?.[foundIndex]?.qty * tempProducts?.[foundIndex]?.price;
                    tempProducts[foundIndex].amount = tempProducts?.[foundIndex]?.qty * tempProducts?.[foundIndex]?.per_unit_selling_price
                    tempProducts[foundIndex].item_type = itemType
                } else {
                    // Product not found, add it to the list
                    tempProducts.push({
                        ...data,
                        per_unit_selling_price: data?.price,
                        profit: 0,
                        purchase_price: 0,
                        item_type: itemType,
                        product: {
                            id: response?.id,
                            label: data?.product?.label
                        },
                        isTaxEditable: true
                    });
                }
                let total = 0
                tempProducts?.map(product => {
                    total += parseFloat(product?.amount)
                })
                setPrevValue("sale_total", (parseFloat(total))?.toFixed(2))
                setPrevValue("payable_amount", (parseFloat(total))?.toFixed(2))
                setPrevValue("products", tempProducts)
                setProducts(tempProducts)
                setValue("product", { id: '', label: '' })
                setValue("qty", '')
                setValue("price", "")
                setValue("tax", "")
                setValue("cashback", '')
                setValue("unit", { id: '', label: '' })
            }
        }).catch(error => console.log(error)).finally(() => setIsProductAdding(false))
    }

    function onSubmit(data) {
        if (itemType == "Product") {
            setIsProductAdding(true)
            const _payload = new FormData()
            _payload.append("type", itemType)
            _payload.append("name", data?.product?.label)
            _payload.append("store_id", user?.data?.selected_store?.id)
            if (data?.tax) {
                _payload.append("tax", data?.tax)
            }
            apiService.createProduct(_payload).then(res => {
                if (res?.code == 200) {
                    if (data?.unit?.id) {
                        updateProductWithUnit(res?.data, data)
                    } else {
                        handleCreateUnit(res?.data, data)
                    }
                }
            }).catch(error => {
                console.log(error)
                setIsProductAdding(false)
            })
        } else {
            const temp = []
            temp.push({ ...data, item_type: "Service", per_unit_selling_price: data?.price })
            let total = 0
            temp?.map(product => {
                total += parseFloat(product?.amount)
            })
            setProducts(temp)
            setPrevValue("sale_total", (parseFloat(total))?.toFixed(2))
            setPrevValue("payable_amount", (parseFloat(total))?.toFixed(2))
            setPrevValue("products", temp)
            reset()
        }
    }

    return (
        <div className="mt-20">
            <div className="grid gap-20">
                <div className="flex gap-20">
                    <Controller
                        name="product"
                        defaultValue=""
                        control={control}
                        render={({ field: { onChange, value } }) => (
                            <Autocomplete
                                freeSolo
                                loading={productLoading}
                                options={productOptions}
                                onChange={(event, item) => {
                                    onChange(item)
                                    handleSelectProduct(item)
                                }}
                                value={value}
                                onInputChange={(event, newInputValue) => {
                                    if (event?.target.value === newInputValue) {
                                        setProductLoading(true)
                                        searchProducts(newInputValue)
                                    }
                                }}
                                className="w-full"
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        label={itemType == "Service" ? t("SEARCHSERVICE") : t("PRODUCTSCANBARCODE")}
                                        fullWidth
                                        error={!!errors?.product?.label}
                                        helperText={errors?.product?.label ? errors?.product?.label?.message : null}
                                        autoFocus
                                    />
                                )}
                            />
                        )}
                    />
                    <div>
                        <Button
                            variant={(products?.length == 0 && prevErrors?.products) ? "outlined" : "contained"}
                            color={(products?.length == 0 && prevErrors?.products) ? "error" : "secondary"}
                            onClick={handleSubmit(onSubmit)}
                            disabled={Boolean(isProductAdding)}
                            startIcon={!isProductAdding && <FuseSvgIcon>heroicons-outline:plus</FuseSvgIcon>}
                        >
                            {isProductAdding ? <CircularProgress color="inherit" size={20} /> : t('ADD')}
                        </Button>
                        {prevErrors?.products?.message && <Typography className="mt-2 text-sm text-red-600"> {prevErrors?.products?.message} </Typography>}
                    </div>
                </div>

                {watch("product")?.label && (
                    <div className="grid md:grid-cols-6 gap-20">
                        <Controller
                            name="price"
                            defaultValue=""
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    label={t("SELLINGPRICE")}
                                    type="number"
                                    variant="outlined"
                                    onChange={(e) => {
                                        field.onChange(e)
                                        handleAmountCalculate()
                                    }}
                                    error={errors?.price?.message || ""}
                                    helperText={errors?.price?.message || ""}
                                />
                            )}
                        />
                        <Controller
                            name="qty"
                            defaultValue=""
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    label={t("QUANTITY")}
                                    type="number"
                                    variant="outlined"
                                    onChange={(e) => {
                                        field.onChange(e)
                                        handleAmountCalculate()
                                    }}
                                    error={errors?.qty?.message || ""}
                                    helperText={errors?.qty?.message || ""}
                                />
                            )}
                        />
                        <div>
                            <Controller
                                name="tax"
                                defaultValue=""
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label={t("TAXPERCENT")}
                                        type="number"
                                        variant="outlined"
                                        onChange={(e) => {
                                            field.onChange(e)
                                            handleAmountCalculate()
                                        }}
                                        error={errors?.tax?.message || ""}
                                        helperText={errors?.tax?.message || ""}
                                    />
                                )}
                            />
                            <FormControl>
                                <RadioGroup
                                    row
                                    aria-labelledby="demo-row-radio-buttons-group-label"
                                    name="row-radio-buttons-group"
                                    defaultValue="inclusive"
                                    onChange={(e) => {
                                        setValue("tax_type", e.target.value)
                                        handleAmountCalculate()
                                    }}
                                >
                                    <FormControlLabel value="inclusive" control={<Radio />} label={
                                        <Typography className="text-sm"> {t("INCLUSIVE")} </Typography>
                                    } />
                                    <FormControlLabel value="exclusive" control={<Radio />} label={
                                        <Typography className="text-sm"> {t("EXCLUSIVE")} </Typography>
                                    } />
                                </RadioGroup>
                            </FormControl>
                        </div>
                        {itemType == "Product" && (
                            <Controller
                                name={"unit"}
                                defaultValue=""
                                control={control}
                                render={({ field: { onChange, value } }) => (
                                    <DropdownPagination
                                        label={t("UNIT")}
                                        onChange={(event, item) => {
                                            onChange(item)
                                        }}
                                        value={value}
                                        onInputChange={(inputValue) => setValue("unit", { id: '', label: inputValue })}
                                        freeSolo
                                        resource="unit"
                                        errors={Boolean(errors?.unit)}
                                        helperText={errors?.unit?.label?.message}
                                    />
                                )}
                            />
                        )}
                        <div>
                            <Controller
                                name="cashback"
                                defaultValue=""
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label={watch("cashback_type") == 'Fixed' ? t("FIXCASHBACKINFLAT") : t("FIXCASHBACKINPERCENT")}
                                        type="number"
                                        variant="outlined"
                                        className="w-full"
                                        disabled={user?.data?.selected_store?.able_to_cashback}
                                        error={errors?.cashback?.message || ""}
                                        helperText={errors?.cashback?.message || ""}
                                    />
                                )}
                            />
                            {!user?.data?.selected_store?.able_to_cashback && (
                                <FormControl>
                                    <RadioGroup
                                        row
                                        aria-labelledby="demo-row-radio-buttons-group-label"
                                        name="row-radio-buttons-group"
                                        defaultValue="Fixed"
                                        onChange={(e) => {
                                            setValue("cashback", '')
                                            setValue("cashback_type", e.target.value)
                                        }}
                                    >
                                        <FormControlLabel value="Fixed" control={<Radio />} label={
                                            <Typography className="text-sm"> {t("FIXED")} </Typography>
                                        } />
                                        <FormControlLabel value="Percent" control={<Radio />} label={
                                            <Typography className="text-sm"> {t("INPERCENT")} </Typography>
                                        } />
                                    </RadioGroup>
                                </FormControl>
                            )}
                        </div>
                        <div>
                            <Controller
                                name="amount"
                                defaultValue=""
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label={t("SUBTOTAL")}
                                        type="number"
                                        variant="outlined"
                                        InputProps={{ readOnly: true }}
                                        error={errors?.amount?.message || ""}
                                        helperText={errors?.amount?.message || ""}
                                    />
                                )}
                            />
                        </div>
                    </div>
                )}

                {watch("product")?.label && user?.data?.selected_store?.able_to_cashback && (
                    <div>
                        <Typography className="text-red-600 text-sm">
                            * {t("GENERATECASHBACKMSG1")}
                        </Typography>
                        <Typography className="mt-5 text-red-600 text-sm">
                            * {t("GENERATECASHBACKMSG2")}
                        </Typography>
                    </div>
                )}
            </div>
        </div>
    )
}

export default SearchProducts