import { Autocomplete, TextField, Button, Typography, FormControl, FormControlLabel, Radio, RadioGroup } from "@mui/material"
import { useState } from "react"
import store from "app/store/index"
import apiService from "src/app/services/apiService/apiService"
import { useForm, Controller } from "react-hook-form"
import * as yup from "yup"
import { yupResolver } from "@hookform/resolvers/yup"
import FuseSvgIcon from "@fuse/core/FuseSvgIcon"
import DropdownPagination from "src/app/common/dropdown-pagination/DropdownPagination"
import calculateTotalSellPrice from "src/utils/calculateTotalSellPrice"

const schema = yup.object().shape({
    isGstRequired: yup.boolean(),
    qty: yup.number().required("Quantity is required.").typeError("Quantity is required.")
        .min(1, "Qauntity cannot be less than 1"),
    price: yup.number().required("Selling price is required.").typeError("Selling price is required.")
        .positive("Selling price must be positive."),
    tax: yup.object().when("isGstRequired", {
        is: true,
        then: () => yup.object({
            id: yup.string().required("Tax is required."),
            label: yup.string().required("Tax is required."),
        })
    }),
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
        }).positive('Cashback must be positive.')
        .test("fixCashbackAmount", "Cashback amount must not be greater than selling price.", function (value) {
            const selling_price = this.parent.price
            if (value !== null && selling_price !== null && value > selling_price) {
                return this.createError({ message: 'Cashback amount cannot be greater than selling price.' });
            }
            return true;
        }),
})

function SearchProducts({ t, products, setProducts, setPrevValue, prevErrors, isGstRequired }) {
    const { user } = store.getState()
    const [productOptions, setProductOptions] = useState([])
    const [productLoading, setProductLoading] = useState(false)
    const [selectedProduct, setSelectedProduct] = useState({ id: '', label: '' })
    const [isService, setIsService] = useState(false)
    const [debounceTime, setDebounceTime] = useState(null)
    const { handleSubmit, control, reset, setValue, getValues, watch, formState: { errors, isValid } } =
        useForm({
            mode: 'onChange',
            defaultValues: { cashback_type: 'Fixed', unit: { id: '', label: '' }, isGstRequired: isGstRequired },
            resolver: yupResolver(schema)
        })

    function searchProducts(searchText) {
        if (debounceTime) {
            clearTimeout(debounceTime)
        }
        const timer = setTimeout(() => {
            if (!searchText) {
                setProductLoading(false)
                setProductOptions([])
                setIsService(false)
                return
            }
            apiService.getProductsByStore(user?.data?.selected_store?.id, searchText).then(res => {
                if (res?.code == 200) {
                    const mergedData = [...res?.data?.products, ...res?.data?.services]
                    const temp = []
                    mergedData?.map(item => {
                        temp.push({
                            id: item?.id,
                            label: item?.name,
                            barcode_no: item?.master_product?.barcode_no,
                            stock: item?.total_qty,
                            qty: 1,
                            purchase_item: item?.purchase_item,
                            item_type: item?.type
                        })
                    })
                    if (mergedData?.length == 1) {
                        const product = {
                            id: mergedData?.[0]?.id,
                            label: mergedData?.[0]?.name,
                            barcode_no: mergedData?.[0]?.master_product?.barcode_no,
                            stock: Number(mergedData?.[0]?.total_qty),
                            qty: 1,
                            purchase_item: mergedData?.[0]?.purchase_item,
                            item_type: mergedData?.[0]?.type
                        }
                        handleSelectProduct(product)
                    } else if (mergedData?.length > 1) {
                        setProductOptions(temp)
                    }
                }
            }).catch(error => console.log(error)).finally(() => setProductLoading(false))
        }, 1000)
        setDebounceTime(timer)
    }

    function handleSelectProduct(data) {
        const temp = [...products]
        if (data?.purchase_item?.length) {
            const selectedProduct = products?.find(item => item?.product?.id == data?.id)
            if (selectedProduct) {
                let totalAddedQuantity = 0
                temp.forEach(p => {
                    if (p?.product?.id == data?.id) {
                        totalAddedQuantity += parseInt(p?.qty)
                    }
                })
                const remainingStock = selectedProduct?.stock - totalAddedQuantity
                let remainingQuantity = data?.qty;
                if (data?.qty > remainingStock) {
                    alert("Available Quantity is : " + remainingStock)
                    setSelectedProduct({ id: '', label: '' })
                } else {
                    if (remainingQuantity > remainingStock) {
                        alert("Available Quantity is : " + remainingStock)
                        setSelectedProduct({ id: '', label: '' })
                    } else {
                        selectedProduct?.purchase_item?.forEach(item => {
                            if (parseInt(item?.qty, 10) > 0) {
                                const existingProductIndex = temp?.findIndex(p => p?.product?.id == data?.id && p?.purchase_id == item?.id)
                                if (existingProductIndex !== -1) {
                                    const availableQty = parseInt(item?.qty, 10) - temp?.[existingProductIndex]?.qty
                                    if (availableQty > 0) {
                                        const addToCart = Math.min(remainingQuantity, availableQty)

                                        // const selling_price = calculateTotalSellPrice(item?.selling_price, item?.tax, item?.tax_type)
                                        const tax_value = item?.sell_tax_value || 0
                                        let selling_price = item?.selling_price
                                        if (item?.tax_type == "inclusive") {
                                            selling_price = parseFloat(item?.selling_price) + parseFloat(tax_value)
                                        }

                                        temp[existingProductIndex].qty += addToCart
                                        temp[existingProductIndex].price = selling_price
                                        if (temp[existingProductIndex]?.tax_type == 'inclusive') {
                                            temp[existingProductIndex].amount = temp[existingProductIndex].qty * selling_price
                                        } else {
                                            const taxAmount = selling_price * item?.tax / 100
                                            temp[existingProductIndex].amount += parseFloat(temp?.[existingProductIndex]?.price) + parseFloat(taxAmount)
                                        }
                                        temp[existingProductIndex]['tax'] = { id: item?.tax || 0, label: item?.tax || 0 }
                                        temp[existingProductIndex].purchase_item_id = item?.id
                                        temp[existingProductIndex].available_qty = item?.qty,
                                            remainingQuantity -= addToCart;
                                    }
                                } else if (remainingQuantity > 0) {
                                    const addToCart = Math.min(remainingQuantity, parseInt(item?.qty, 10))
                                    const amountWithTax = addToCart * item?.selling_price;
                                    const tax = item?.tax || 0;
                                    const taxPrice = (amountWithTax * tax) / 100;
                                    const totalAmountWithTax = amountWithTax + taxPrice;

                                    const tax_value = item?.sell_tax_value || 0
                                    const purchase_price = calculateTotalSellPrice(parseFloat(item?.per_product_price), item?.tax, item?.tax_type)
                                    // const selling_price = calculateTotalSellPrice(item?.selling_price, item?.tax, item?.tax_type)
                                    let selling_price = item?.selling_price
                                    if (item?.tax_type == "inclusive") {
                                        selling_price = parseFloat(item?.selling_price) + parseFloat(tax_value)
                                    }

                                    temp.push({
                                        product: { id: data?.id, label: data?.label },
                                        barcode_no: data?.barcode_no,
                                        purchase_id: item?.id,
                                        // purchase_price: item?.per_product_price,
                                        purchase_price: purchase_price?.toFixed(2),
                                        per_unit_purchase_price: item?.per_product_price,
                                        profit: item?.selling_price - item?.per_product_price,
                                        qty: addToCart,
                                        // amount: totalAmountWithTax,
                                        amount: item?.tax_type == 'inclusive' ? selling_price?.toFixed(2) : totalAmountWithTax,
                                        purchase_item_id: item?.id,
                                        // price: item?.selling_price,
                                        price: selling_price?.toFixed(2),
                                        per_unit_selling_price: item?.selling_price,
                                        stock: data?.stock,
                                        purchase_item: data?.purchase_item,
                                        available_qty: item?.qty,
                                        cashback: item?.fix_cashback_amount != 0 ? item?.fix_cashback_amount : '',
                                        cashback_type: item?.cashback_type,
                                        item_type: data?.item_type,
                                        tax: { id: item?.tax || 0, label: item?.tax || 0 },
                                        tax_type: item?.tax_type,
                                        tax_value,
                                        unit: { id: item?.unit_data?.id || '', label: item?.unit_data?.name || '' },
                                    })
                                    remainingQuantity -= addToCart
                                }
                            }
                        })
                        let total = 0
                        temp.map(item => total += parseFloat(item?.amount))
                        setProducts(temp)
                        setPrevValue("total", (parseFloat(total))?.toFixed(2))
                        setPrevValue("payable_amount", (parseFloat(total))?.toFixed(2))
                        setPrevValue("products", temp)
                        setSelectedProduct({ id: '', label: '' })
                        setIsService(false)
                    }
                }
            } else {
                const firstPurchaseItem = data?.purchase_item?.[0];
                if (firstPurchaseItem && parseInt(firstPurchaseItem.qty) > 0) {
                    const tax = firstPurchaseItem?.tax || 0;
                    const taxPrice = (firstPurchaseItem?.selling_price * tax) / 100;
                    const totalAmountWithTax = firstPurchaseItem?.selling_price + taxPrice

                    const tax_value = firstPurchaseItem?.sell_tax_value || 0
                    const purchase_price = calculateTotalSellPrice(parseFloat(firstPurchaseItem?.per_product_price), firstPurchaseItem?.tax, firstPurchaseItem?.tax_type)
                    // const selling_price = calculateTotalSellPrice(firstPurchaseItem?.selling_price, firstPurchaseItem?.tax, firstPurchaseItem?.tax_type)
                    let selling_price = firstPurchaseItem?.selling_price
                    if (firstPurchaseItem?.tax_type == "inclusive") {
                        selling_price = parseFloat(firstPurchaseItem?.selling_price) + parseFloat(tax_value)
                    }

                    temp.push({
                        product: { id: data?.id, label: data?.label },
                        barcode_no: data?.barcode_no,
                        purchase_id: firstPurchaseItem.id,
                        // purchase_price: firstPurchaseItem?.per_product_price,
                        purchase_price: purchase_price?.toFixed(2),
                        per_unit_purchase_price: firstPurchaseItem?.per_product_price,
                        profit: firstPurchaseItem?.selling_price - firstPurchaseItem?.per_product_price,
                        qty: 1,
                        purchase_item_id: firstPurchaseItem.id,
                        stock: data?.stock,
                        // price: firstPurchaseItem?.selling_price,
                        price: selling_price?.toFixed(2),
                        per_unit_selling_price: firstPurchaseItem?.selling_price,
                        purchase_item: data?.purchase_item,
                        available_qty: firstPurchaseItem?.qty,
                        cashback: firstPurchaseItem?.fix_cashback_amount != 0 ? firstPurchaseItem?.fix_cashback_amount : "",
                        cashback_type: firstPurchaseItem?.cashback_type,
                        item_type: data?.item_type,
                        // amount: totalAmountWithTax,
                        amount: firstPurchaseItem?.tax_type == "inclusive" ? selling_price?.toFixed(2) : totalAmountWithTax,
                        tax: { id: firstPurchaseItem?.tax || 0, label: firstPurchaseItem?.tax || 0 },
                        tax_type: firstPurchaseItem?.tax_type,
                        tax_value,
                        unit: { id: firstPurchaseItem?.unit_data?.id || '', label: firstPurchaseItem?.unit_data?.name || '' },
                    })
                    let total = 0
                    temp.map(item => total += parseFloat(item?.amount))
                    setProducts(temp)
                    setPrevValue("total", (parseFloat(total))?.toFixed(2))
                    setPrevValue("payable_amount", (parseFloat(total))?.toFixed(2))
                    setPrevValue("products", temp)
                    setSelectedProduct({ id: '', label: '' })
                    setProductOptions([])
                    setIsService(false)
                }
            }
        } else {
            setSelectedProduct(data)
            setIsService(true)
        }
    }

    function handleAmountCalculate() {
        const qty = Number(getValues("qty"))
        const price = parseFloat(getValues("price"))
        const tax = parseFloat(getValues("tax")?.id) || 0
        const taxAmount = price * qty * tax / 100

        let total = 0
        if (tax) {
            total = price * qty + taxAmount
        } else {
            total = price * qty
        }
        setValue("amount", (parseFloat(total)).toFixed(2) || 0)
    }

    function onSubmit(data) {
        const temp = [...products]
        const foundIndex = temp?.findIndex(product => product?.product?.id == selectedProduct?.id)
        if (foundIndex !== -1) {
            temp[foundIndex].qty += Number(data?.qty)
            const taxAmount = temp?.[foundIndex]?.qty * temp?.[foundIndex]?.price + (parseFloat(temp?.[foundIndex]?.tax) || 0) / 100
            temp[foundIndex].amount = temp?.[foundIndex]?.qty * temp?.[foundIndex]?.price + taxAmount
        } else {
            const tax = data?.tax?.id || 0;
            const tax_value = data?.price * tax / 100

            temp.push({
                product: { id: selectedProduct?.id, label: selectedProduct?.label },
                purchase_id: '',
                qty: Number(data?.qty),
                // amount: totalAmountWithTax,
                amount: Number(data?.qty) * parseFloat(data?.price) + parseFloat(tax_value),
                purchase_item_id: '',
                price: parseFloat(data?.price),
                purchase_price: 0,
                profit: 0,
                per_unit_selling_price: parseFloat(data?.price),
                tax: { id: parseFloat(data?.tax?.id), label: parseFloat(data?.tax?.id) },
                tax_type: data?.tax_type,
                tax_value: parseFloat(tax_value) || 0,
                cashback: data?.cashback != 0 ? data?.cashback : '',
                cashback_type: data?.cashback_type,
                unit: { id: data?.unit?.id || '', label: data?.unit?.label || '' },
                item_type: selectedProduct?.item_type
            })
        }
        let total = 0
        temp.map(item => total += parseFloat(item?.amount))
        setProducts(temp)
        setPrevValue("products", temp)
        setPrevValue("total", total)
        setPrevValue("payable_amount", total)
        setSelectedProduct({ id: '', label: '' })
        setIsService(false)
        reset()
    }

    return (
        <div className="mt-20">
            <div className="grid gap-20">
                <div className="flex gap-20">
                    <Autocomplete
                        className="w-full"
                        options={productOptions}
                        loading={productLoading}
                        onChange={(event, item) => {
                            setSelectedProduct(item)
                            handleSelectProduct(item)
                        }}
                        onInputChange={(event, newInputValue) => {
                            if (event?.target.value === newInputValue) {
                                setProductLoading(true)
                                searchProducts(newInputValue)
                            }
                        }}
                        filterOptions={(option) => option}
                        value={selectedProduct}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                label={t("PRODUCTSCANBARCODESERVICE")}
                                fullWidth
                                autoFocus
                                error={!!prevErrors?.products?.message}
                                helperText={prevErrors?.products?.message ? prevErrors?.products?.message : null}
                            />
                        )}
                    />
                    {isService && (
                        <div>
                            <Button
                                variant="contained"
                                color="secondary"
                                disabled={Boolean(!isValid)}
                                onClick={handleSubmit(onSubmit)}
                                startIcon={<FuseSvgIcon>heroicons-outline:plus</FuseSvgIcon>}
                            >
                                {t("ADD")}
                            </Button>
                        </div>
                    )}
                </div>

                {isService && (
                    <div className="grid md:grid-cols-5 gap-20">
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
                        {isGstRequired && (
                            <Controller
                                name="tax"
                                defaultValue=""
                                control={control}
                                render={({ field: { onChange, value } }) => (
                                    <DropdownPagination
                                        label={t("TAXPERCENT")}
                                        onChange={(event, item) => {
                                            onChange(item);
                                            handleAmountCalculate()
                                        }}
                                        value={value}
                                        resource={`tax?store_id=${user?.data?.selected_store?.id}`}
                                        errors={Boolean(errors?.tax?.id)}
                                        helperText={errors?.tax?.id?.message}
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
                )}

                {isService && user?.data?.selected_store?.able_to_cashback && (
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