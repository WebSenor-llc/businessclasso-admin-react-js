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
    const [searchType, setSearchType] = useState("name")
    const { handleSubmit, control, reset, setValue, getValues, watch, formState: { errors, isValid } } =
        useForm({
            mode: 'onChange',
            defaultValues: {
                cashback_type: 'Fixed',
                unit: { id: '', label: '' },
                isGstRequired: isGstRequired
            },
            resolver: yupResolver(schema)
        })

    function bifurcateOptionsWithSerial(productArr, searchedText) {
        const tempOptions = []

        productArr?.forEach(element => {
            if (element?.item_type == "Product") {
                const purchaseItemsWithSerial = element?.purchase_item?.filter(item => item?.common_identifier)
                const purchaseItemsWithoutSerial = element?.purchase_item?.filter(item => !item?.common_identifier)

                if (purchaseItemsWithSerial?.length > 0) {
                    if (element?.purchase_item?.length == 1 && productArr?.length == 1) {
                        handleSelectProduct({
                            id: element?.id,
                            label: `${element?.label} - IMEI/Serial: ${purchaseItemsWithSerial?.[0]?.common_identifier}`,
                            purchase_item: element?.purchase_item,
                            barcode_no: element?.barcode_no,
                            name: element?.label,
                            stock: purchaseItemsWithSerial?.[0]?.qty,
                            imei: purchaseItemsWithSerial?.[0]?.common_identifier,
                            item_type: element?.item_type
                        })
                    } else {
                        if (searchType == "imei") {
                            const findedSerial = purchaseItemsWithSerial?.find(item => item?.common_identifier == searchedText)
                            if (findedSerial?.common_identifier) {
                                handleSelectProduct({
                                    id: element?.id,
                                    label: `${element?.label} - IMEI/Serial: ${purchaseItemsWithSerial?.[0]?.common_identifier}`,
                                    purchase_item: element?.purchase_item,
                                    barcode_no: element?.barcode_no,
                                    name: element?.label,
                                    stock: purchaseItemsWithSerial?.[0]?.qty,
                                    imei: purchaseItemsWithSerial?.[0]?.common_identifier,
                                    item_type: element?.item_type
                                })
                            }
                        } else {
                            purchaseItemsWithSerial?.forEach(item => {
                                tempOptions.push({
                                    id: element?.id,
                                    label: `${element?.label} - IMEI/Serial: ${item?.common_identifier}`,
                                    purchase_item: element?.purchase_item,
                                    barcode_no: element?.barcode_no,
                                    name: element?.label,
                                    stock: item?.qty,
                                    imei: item?.common_identifier,
                                    item_type: element?.item_type
                                })
                            })
                        }
                    }
                }

                if (purchaseItemsWithoutSerial?.length > 0) {
                    const totalQtyWithoutSerial = purchaseItemsWithoutSerial.reduce((acc, item) => acc + Number(item.qty), 0);
                    const last_purchase = purchaseItemsWithoutSerial?.[purchaseItemsWithoutSerial?.length - 1]
                    const productToAdd = {
                        id: element?.id,
                        label: `${element?.label} - ${t("INSTOCK")}: ${totalQtyWithoutSerial}`,
                        name: element?.label,
                        purchase_item: element?.purchase_item,
                        barcode_no: element?.barcode_no,
                        stock: totalQtyWithoutSerial,
                        imei: '',
                        item_type: element?.item_type,
                        is_group: true,
                        purchase_item_id: last_purchase?.id
                    }
                    if (element?.purchase_item?.length == 1 && productArr?.length == 1) {
                        handleSelectProduct(productToAdd)
                    } else {
                        tempOptions.push(productToAdd)
                    }
                }
            } else {
                const productToAdd = {
                    id: element?.id,
                    label: element?.label,
                    name: element?.label,
                    barcode_no: element?.master_product?.barcode_no,
                    qty: 1,
                    purchase_item: element?.purchase_item,
                    item_type: element?.item_type
                }
                tempOptions.push(productToAdd)
            }
        })
        setProductOptions(tempOptions)
    }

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
            apiService.getProductsByStore(user?.data?.selected_store?.id, searchText, searchType).then(res => {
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

                    bifurcateOptionsWithSerial(temp, searchText)
                }
            }).catch(error => console.log(error)).finally(() => setProductLoading(false))
        }, 1000)
        setDebounceTime(timer)
    }

    function handleSelectProduct(data) {
        const temp = [...products]

        if (data?.purchase_item?.length) {
            const last_purchase = data?.purchase_item?.[data?.purchase_item?.length - 1]
            const existingProductIndex = products?.findIndex(item => item?.purchase_item_id == data?.purchase_item_id)
            const taxPrice = last_purchase?.sell_tax_value || 0
            const totalAmountWithTax = (parseFloat(last_purchase?.selling_price)) + (parseFloat(taxPrice))
            const purchase_price = parseFloat(last_purchase?.per_product_price || 0) + parseFloat(last_purchase?.tax_value || 0)

            let selling_price = last_purchase?.selling_price
            if (last_purchase?.tax_type == "inclusive") {
                selling_price = parseFloat(last_purchase?.selling_price) + parseFloat(taxPrice)
            }

            if (existingProductIndex != -1 && data?.is_group) {
                const updatedProducts = [...products]
                const productToUpdate = updatedProducts[existingProductIndex]

                if (productToUpdate?.qty < data?.stock) {
                    productToUpdate.qty += 1;
                    productToUpdate.amount = selling_price * productToUpdate.qty
                    let total = 0
                    temp.map(item => total += parseFloat(item?.amount))
                    setProducts(temp)
                    setPrevValue("total", (parseFloat(total))?.toFixed(2))
                    setPrevValue("payable_amount", (parseFloat(total))?.toFixed(2))
                    setPrevValue("products", temp)
                } else {
                    alert("Quantity is not available!");
                }
            } else {
                const isSerialExist = products?.find(el => el?.imei == data?.imei)
                if (isSerialExist?.imei && isSerialExist?.imei == data?.imei) {
                    alert("Product is already added with this IMEI/Serial number.")
                    setSelectedProduct({ id: '', label: '' })
                } else {
                    temp.push({
                        product: { id: data?.id, label: data?.name },
                        barcode_no: data?.barcode_no,
                        qty: 1,
                        purchase_price: purchase_price?.toFixed(2),
                        per_unit_purchase_price: last_purchase?.per_product_price,
                        profit: last_purchase?.selling_price - last_purchase?.per_product_price,
                        price: selling_price?.toFixed(2),
                        per_unit_selling_price: last_purchase?.selling_price,
                        purchase_item: data?.purchase_item,
                        available_qty: data?.stock,
                        cashback: last_purchase?.fix_cashback_amount != 0 ? last_purchase?.fix_cashback_amount : "",
                        cashback_type: last_purchase?.cashback_type,
                        item_type: data?.item_type,
                        amount: last_purchase?.tax_type == "inclusive" ? selling_price?.toFixed(2) : totalAmountWithTax,
                        tax: { id: last_purchase?.tax || 0, label: last_purchase?.tax || 0 },
                        tax_type: last_purchase?.tax_type,
                        tax_value: taxPrice,
                        unit: { id: last_purchase?.unit_data?.id || '', label: last_purchase?.unit_data?.name || '' },
                        imei: data?.imei || "",
                        purchase_item_id: data?.purchase_item_id
                    })
                    let total = 0
                    temp.map(item => total += parseFloat(item?.amount))
                    setProducts(temp)
                    setPrevValue("total", (parseFloat(total))?.toFixed(2))
                    setPrevValue("payable_amount", (parseFloat(total))?.toFixed(2))
                    setPrevValue("products", temp)
                }
            }
            setSelectedProduct({ id: '', label: '' })
            setProductOptions([])
            setIsService(false)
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
        const tax = data?.tax?.id || 0;
        const tax_value = data?.price * tax / 100

        if (foundIndex !== -1) {
            temp[foundIndex].qty += Number(data?.qty)
            temp[foundIndex].price = data?.price
            temp[foundIndex].amount = Number(temp?.[foundIndex]?.qty) * (parseFloat(data?.price) + parseFloat(tax_value))
        } else {
            temp.push({
                product: { id: selectedProduct?.id, label: selectedProduct?.label },
                purchase_id: '',
                qty: Number(data?.qty),
                amount: Number(data?.qty) * (parseFloat(data?.price) + parseFloat(tax_value)),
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
            <FormControl>
                <RadioGroup
                    row
                    aria-labelledby="demo-row-radio-buttons-group-label"
                    name="row-radio-buttons-group"
                    defaultValue="name"
                    onChange={(e) => setSearchType(e.target.value)}
                >
                    <FormControlLabel
                        value="name"
                        control={<Radio />}
                        label={
                            <Typography className="text-sm">
                                {t("SEARCHBYNAMEBARCODE")}
                            </Typography>
                        }
                    />
                    <FormControlLabel
                        value="imei"
                        control={<Radio />}
                        label={
                            <Typography className="text-sm">
                                {t("SEARCHBYSERIAL")}
                            </Typography>
                        }
                    />
                </RadioGroup>
            </FormControl>

            <div className="grid gap-20 mt-10">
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