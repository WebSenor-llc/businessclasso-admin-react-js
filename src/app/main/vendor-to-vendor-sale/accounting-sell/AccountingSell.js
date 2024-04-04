import { yupResolver } from "@hookform/resolvers/yup"
import store from "app/store/index"
import React, { useEffect, useState } from "react"
import { useForm, Controller } from "react-hook-form"
import { useNavigate, useLocation, useParams } from "react-router-dom"
import { schema } from "./schema"
import FusePageCarded from "@fuse/core/FusePageCarded"
import FuseLoading from "@fuse/core/FuseLoading"
import { TextField, Autocomplete, Typography, Button, lighten, Box, FormControl, FormLabel, RadioGroup, FormControlLabel, Radio, } from "@mui/material"
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader"
import apiService from "src/app/services/apiService/apiService"
import Products from "./Products"
import clsx from "clsx"
import FuseSvgIcon from "@fuse/core/FuseSvgIcon"
import dayjs from "dayjs"
import { showMessage } from "app/store/fuse/messageSlice"
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers"
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs"
import { DemoContainer } from "@mui/x-date-pickers/internals/demo"
import SearchProducts from "./search-product/SearchProducts"
import Summary from "./Summary"
import AppConfig from "src/utils/appConfig"
import calculateTotalSellPrice from "src/utils/calculateTotalSellPrice"
import FuseInformation from "src/app/common/information/FuseInformation"
import { useTranslation } from "react-i18next"

const deliver_status = [{ id: "Pending", label: "PENDING" },
{ id: "Dispatched", label: "DISPATCHED" },
{ id: "Delivered", label: "DELIVERED" },]

const defaultValues = {
    isRequestedUser: false,
    customer: { id: '', label: '' },
    state: { id: '', label: '' },
    payment_method: 'Cash',
    delivery_status: 'Delivered',
    products: [],
    priceErrors: [],
    isGstRequired: false
}

function AccountingSell() {
    const { t } = useTranslation("manage-sale")
    const navigate = useNavigate()
    const location = useLocation()
    const { requested_sell_id } = useParams()
    const { user, userConfig } = store.getState()
    const [loading, setLoading] = useState(false)
    const [products, setProducts] = useState([])
    const [customers, setCustomers] = useState([])
    const [debounceTimer, setDebounceTimer] = useState(null)
    const [customerLoading, setCustomerLoading] = useState(false)
    const [paymentMethods, setPaymentMethods] = useState([])
    const [sellRequestData, setSellRequestData] = useState(null)
    const [cheque, setCheque] = useState(null)
    const [isSameState, setIsSameState] = useState(false)
    const [selectedPayment, setSelectedPayment] = useState('Cash')
    const [selectedDelivery, setSelectedDelivery] = useState('Delivered')
    const [selectedCustomer, setSelectedCustomer] = useState(null)
    const [states, setStates] = useState([])
    const { handleSubmit, control, setValue, watch, clearErrors, formState: { errors } }
        = useForm({ mode: 'onChange', defaultValues, resolver: yupResolver(schema) })

    function fetCustomers(searchedText) {
        if (debounceTimer) {
            clearTimeout(debounceTimer)
        }
        const timer = setTimeout(() => {
            if (!searchedText) {
                setCustomers([])
                setCustomerLoading(false)
                return
            }
            apiService.accountingSellCustomer(searchedText).then(res => {
                if (res?.code == 200) {
                    const temp = []
                    res?.data?.map(item => {
                        temp.push({
                            id: item?.id,
                            label: item?.name,
                            phone: item?.mobile,
                            state: item?.address?.state,
                            is_vendor: item?.is_vendor,
                            store_id: item?.store_id,
                            address: item?.address
                        })
                    })
                    setCustomers(temp)
                }
            }).catch(error => console.log(error)).finally(() => setCustomerLoading(false))
        }, 1000)
        setDebounceTimer(timer)
    }

    function handleSelectCustomer(customer) {
        setValue("phone", customer?.phone || '--')
        setValue("state", { id: customer?.state || '', label: customer?.state || '' })
        setSelectedCustomer(customer)
        const area = customer?.address?.area ? customer?.address?.area + ", " : ""
        const city = customer?.address?.city ? customer?.address?.city + ", " : ""
        const state = customer?.address?.state ? customer?.address?.state + ", " : ""
        const country = customer?.address?.country ? customer?.address?.country + ", " : ""
        const pincode = customer?.address?.pincode ? customer?.address?.pincode : ""
        const fullAddress = area + city + state + country + pincode
        if (customer?.address?.state) {
            setValue("full_address", fullAddress || "")
        } else {
            setValue("full_address", "")
        }
        if (customer?.state == user?.data?.selected_store?.state) {
            setIsSameState(true)
        }
    }

    function getSellData() {
        setLoading(true)
        apiService.getQuotationById(requested_sell_id).then(res => {
            if (res?.status == 200) {
                const temp = []
                res?.data?.quotation_product?.map(item => {
                    const purchase_item = item?.product?.purchase_item?.find(purchaseItem => purchaseItem?.id == item?.purchase_item_id)
                    const taxPrice = (purchase_item?.selling_price * purchase_item?.tax) / 100;
                    const totalAmountWithTax = purchase_item?.selling_price + taxPrice;
                    const selling_price = calculateTotalSellPrice(purchase_item?.selling_price, purchase_item?.tax, purchase_item?.tax_type)
                    const subTotal = purchase_item?.tax_type == 'inclusive' ? selling_price * item?.qty : totalAmountWithTax * item?.qty

                    temp.push({
                        product: { id: item?.product?.id, label: item?.product?.name },
                        purchase_item_id: item?.purchase_item_id,
                        purchase_id: item?.purchase_item_id,
                        barcode_no: item?.barcode_no,
                        cashback_type: item?.cashback_type,
                        fix_cashback_amount: item?.cashback || 0,
                        price: purchase_item?.tax_type == 'inclusive' ? selling_price?.toFixed(2) : totalAmountWithTax,
                        per_unit_selling_price: purchase_item?.tax_type == 'inclusive' ? selling_price?.toFixed(2) : totalAmountWithTax,
                        profit: purchase_item?.selling_price - purchase_item?.purchase_price,
                        qty: parseInt(item?.qty),
                        item_type: item?.item_type,
                        tax: { id: item?.tax, label: item?.tax },
                        amount: subTotal?.toFixed(2),
                        quotation_product_id: item?.id,
                        purchase_available_qty: purchase_item?.qty || 0
                    })
                })
                setProducts(temp)
                setValue("products", temp)
                setValue("total", res?.data?.total)
                setValue("payable_amount", res?.data?.payable_amount)
                if (res?.data?.payment_method) {
                    const parsed = JSON.parse(res?.data?.payment_method)?.[0]
                    setValue("payment_method", parsed)
                    setSelectedPayment(parsed)
                }
                setValue("remark", res?.data?.description)
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    function getStates() {
        apiService.getStates(101).then(res => {
            if (res?.status == 200) {
                const tempStates = []
                res?.data?.map(item => {
                    tempStates.push({ id: item?.id, label: item?.name })
                })
                setStates(tempStates)
            }
        }).catch(error => console.log(error))
    }

    useEffect(() => {
        getStates()
        const payment_methods = []
        if (location?.state?.sellRequestData) {
            userConfig?.data?.payment_method_for_event?.forEach(item => {
                payment_methods.push({ id: item, label: item })
            })
        } else {
            userConfig?.data?.payment_method?.forEach(item => {
                payment_methods.push({ id: item, label: item })
            })
        }
        setPaymentMethods(payment_methods)

        if (location?.state?.sellRequestData) {
            setValue("isRequestedUser", true)
            const sell_requested_data = location?.state?.sellRequestData
            setValue("customer", { id: sell_requested_data?.user?.id, label: sell_requested_data?.user?.name })
            setSelectedCustomer({ id: sell_requested_data?.user?.id, label: sell_requested_data?.user?.name, store_id: sell_requested_data?.from_store_id })
            setSellRequestData(location?.state?.sellRequestData)
        }
        if (location?.state?.sellRequestData?.user_info == 1) {
            setValue("phone", location?.state?.sellRequestData?.user?.mobile)
            setValue("state", { id: location?.state?.sellRequestData?.user?.address?.state || '', label: location?.state?.sellRequestData?.user?.address?.state || '' })
            const address = location?.state?.sellRequestData?.user?.address
            const area = address?.area ? address?.area + ", " : ""
            const city = address?.city ? address?.city + ", " : ""
            const state = address?.state ? address?.state + ", " : ""
            const country = address?.country ? address?.country + ", " : ""
            const pincode = address?.pincode ? address?.pincode : ""
            const fullAddress = area + city + state + country + pincode
            setValue("full_address", fullAddress || "")
        } else {
            const phone = location?.state?.sellRequestData?.user?.mobile
            const encrypt = phone?.replace(/^\d{6}/, 'xxxxxx');
            setValue("phone", encrypt)
        }

        if (requested_sell_id) {
            getSellData()
        }

        setValue("isGstRequired", true)
    }, [userConfig])

    const handleChequeUpload = (e) => {
        const file = e.target.files[0]
        if (file) {
            setCheque(file)
            setValue('cheque', 'uploaded')
            clearErrors('cheque')
        }
    }

    function createSale(id, total, data) {
        const _payload = new FormData()
        if (sellRequestData?.id) {
            _payload.append("quotation_request_id", sellRequestData?.id)
        }
        _payload.append("sale_type", "sale")
        _payload.append("user_id", selectedCustomer?.id)
        _payload.append("quotation_id", id)
        _payload.append("sale_total", (parseFloat(total))?.toFixed(2) || 0)
        _payload.append("payable_amount", (parseFloat(data?.payable_amount))?.toFixed(2) || 0)
        _payload.append("payment_method", selectedPayment)
        _payload.append('ledger_type', selectedPayment == 'Cash' ? "Cash" : "Bank")
        _payload.append("remark", data?.remark)
        _payload.append('delivery_status', selectedDelivery)
        _payload.append("delivery_address", data?.full_address)
        _payload.append('supply_state', data?.state?.label)
        if (selectedCustomer?.store_id) {
            _payload.append("to_store_id", selectedCustomer?.store_id)
        }
        if (selectedPayment == 'Credit') {
            _payload.append('cheque_date', dayjs(data?.due_date).format('YYYY-MM-DD'))
        }
        if (Number(data?.payable_amount) == Number(total)) {
            _payload.append('payment_status', "Paid")
        } else if (!Number(data?.payable_amount)) {
            _payload.append('payment_status', "Unpaid")
        } else {
            _payload.append('payment_status', "Partially")
        }
        if (selectedPayment == 'Cheque') {
            _payload.append("cheque_image", cheque)
            _payload.append("cheque_date", dayjs(data?.cheque_date).format("YYYY-MM-DD"))
        }
        apiService.createSale(_payload).then(res => {
            if (res?.code == 200) {
                store.dispatch(showMessage({ message: res?.message, variant: "success" }))
                navigate("/apps/total-sale/list?default_tab=3")
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    function handleSendQuotation(quotation_id, event) {
        const _payload = new FormData()
        if (event.nativeEvent.submitter.name == 'draft') {
            _payload.append("status", "Draft")
        } else {
            _payload.append("status", "Received")
        }
        _payload.append("quotation_id", quotation_id)
        _payload.append('quotation_request_id', sellRequestData?.id || "")
        apiService.sendQuotation(_payload).then(res => {
            if (res?.code == 200) {
                if (event.nativeEvent.submitter.name == 'draft') {
                    navigate("/apps/total-sale/list?default_tab=1")
                } else {
                    navigate("/apps/total-sale/list?default_tab=2")
                }
                store.dispatch(showMessage({ message: res?.message, variant: 'success' }))
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    function createQuotation(data, event) {
        const _payload = new FormData()
        _payload.append("title", "Vendor Sale")
        _payload.append("description", data?.remark)
        _payload.append("store_id", user?.data?.selected_store?.id)
        _payload.append('payment_method[0]', selectedPayment)
        _payload.append("payable_amount", (parseFloat(data?.payable_amount))?.toFixed(2) || 0)
        _payload.append("total", (parseFloat(data?.total))?.toFixed(2) || 0)

        const updatedProducts = formateProductsArr()

        updatedProducts?.map((item, index) => {
            _payload.append(`product[${index}][id]`, item?.id)
            _payload.append(`product[${index}][price]`, (parseFloat(item?.price))?.toFixed(2))
            _payload.append(`product[${index}][qty]`, item?.qty)
            _payload.append(`product[${index}][purchase_item_id]`, item?.purchase_item_id)
            _payload.append(`product[${index}][tax]`, item?.tax || 0)
            _payload.append(`product[${index}][barcode_no]`, item?.barcode_no || '')
            _payload.append(`product[${index}][cashback]`, item?.cashback || 0)
            _payload.append(`product[${index}][cashback_type]`, item?.cashback_type || '')
            _payload.append(`product[${index}][item_type]`, item?.item_type)
            _payload.append(`product[${index}][tax_value]`, (parseFloat(item?.tax_value))?.toFixed(2) || 0)
            if (item?.imei) {
                _payload.append(`product[${index}][common_identifier]`, item?.imei)
            }
            if (item?.unit?.label) {
                _payload.append(`product[${index}][unit]`, item?.unit)
            }
            if (item?.quotation_product_id) {
                _payload.append(`product[${index}][quotation_product_id]`, item?.quotation_product_id)
            }
        })

        if (Number(data?.payable_amount) == Number(data?.total)) {
            _payload.append('payment_status', "Paid")
        } else if (!Number(data?.payable_amount)) {
            _payload.append('payment_status', "Unpaid")
        } else {
            _payload.append('payment_status', "Partially")
        }
        if (selectedPayment == 'Cheque') {
            _payload.append("cheque", cheque)
        }

        if (!requested_sell_id || data?.payment_method != 'Online') {
            apiService.createQuotation(_payload).then(res => {
                if (res?.code == 200) {
                    if (sellRequestData && (data?.payment_method == 'Online' || event.nativeEvent.submitter.name == 'draft')) {
                        handleSendQuotation(res?.data?.id, event)
                    } else {
                        createSale(res?.data?.id, data?.total, data)
                    }
                }
            }).catch(error => {
                console.log(error)
                setLoading(false)
            })
        } else {
            _payload.append("_method", "PUT");
            _payload.append("quotation_id", requested_sell_id)
            apiService.updateQuotationById(requested_sell_id, _payload).then((res) => {
                if (res?.code == 200) {
                    handleSendQuotation(requested_sell_id, event)
                }
            }).catch((error) => console.log(error))
        }
    }

    function formateProductsArr() {
        const tempProducts = [...products]
        const updatedProducts = []

        for (const product of tempProducts) {
            if (product?.item_type === "Product" && product?.purchase_item) {
                for (const item of product?.purchase_item) {
                    const productIndex = tempProducts?.findIndex(prod => prod?.imei == item?.common_identifier)

                    if (productIndex != - 1) {
                        const prod = { ...tempProducts?.[productIndex] }
                        updatedProducts.push({
                            id: prod?.product?.id,
                            price: prod?.per_unit_selling_price,
                            qty: Math.min(item?.qty, prod?.qty),
                            purchase_item_id: item?.id,
                            tax: prod?.tax?.id,
                            barcode_no: prod?.barcode_no,
                            imei: prod?.imei,
                            cashback: prod?.cashback,
                            cashback_type: prod?.cashback_type,
                            item_type: prod?.item_type,
                            tax_value: prod?.tax_value,
                            unit: prod?.unit?.id || prod?.unit?.label,
                            quotation_product_id: prod?.quotation_product_id,
                        })

                        prod.qty -= item?.qty;
                        if (prod?.qty == 0) {
                            tempProducts?.splice(productIndex, 1)
                        }
                    } else {
                        const nonImeiProduct = tempProducts?.find(prod => prod?.imei == "")

                        if (nonImeiProduct) {
                            const copyNonImeiProduct = { ...nonImeiProduct };
                            updatedProducts.push({
                                id: copyNonImeiProduct?.product?.id,
                                price: copyNonImeiProduct?.per_unit_selling_price,
                                qty: Math.min(item?.qty, copyNonImeiProduct?.qty),
                                purchase_item_id: item?.id,
                                tax: copyNonImeiProduct?.tax?.id,
                                barcode_no: copyNonImeiProduct?.barcode_no,
                                imei: copyNonImeiProduct?.imei,
                                cashback: copyNonImeiProduct?.cashback,
                                cashback_type: copyNonImeiProduct?.cashback_type,
                                item_type: copyNonImeiProduct?.item_type,
                                tax_value: copyNonImeiProduct?.tax_value,
                                unit: copyNonImeiProduct?.unit?.id || copyNonImeiProduct?.unit?.label,
                                quotation_product_id: copyNonImeiProduct?.quotation_product_id,
                            })

                            copyNonImeiProduct.qty -= item?.qty;
                            if (copyNonImeiProduct.qty === 0) {
                                tempProducts?.splice(tempProducts?.indexOf(nonImeiProduct), 1);
                            }
                        }
                    }
                }
            } else if (product?.item_type === "Service" && !updatedProducts?.some(p => p?.id == product?.id)) {
                updatedProducts.push(product);
            }
        }

        return updatedProducts
    }

    function onSubmit(data, event) {
        setLoading(true)
        const _payload = new FormData()
        _payload.append('vendor_id', user?.data?.id)
        _payload.append("user_info", 1)
        _payload.append("accounting_sell", 1)
        _payload.append("from_store_id", user?.data?.selected_store?.id)
        createQuotation(data, event)
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <FusePageCarded
                header={
                    <CommonFormHeader
                        navigateBack={() => navigate(-1)}
                        disabled={
                            Boolean(loading) ||
                            Boolean(watch("priceErrors")?.some(el => el != '')) ||
                            Boolean(watch("cashbackErrors")?.some(el => el != ''))
                        }
                        title={t("ACCOUNTINGSELL")}
                        buttonText={t("COMPLETECART")}
                        isDraftButton={(requested_sell_id || sellRequestData) ? true : false}
                    />
                }
                content={
                    loading ? (
                        <FuseLoading />
                    ) : (
                        <div className="p-16 sm:p-24 min-h-[60vh]">
                            <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-20 mt-10">
                                <Controller
                                    name="customer"
                                    defaultValue=""
                                    control={control}
                                    render={({ field: { onChange, value } }) => (
                                        <Autocomplete
                                            options={customers}
                                            loading={Boolean(customerLoading)}
                                            onChange={(event, item) => {
                                                onChange(item);
                                                handleSelectCustomer(item)
                                            }}
                                            onInputChange={(event, newInputValue) => {
                                                setCustomerLoading(true)
                                                fetCustomers(newInputValue)
                                            }}
                                            readOnly={Boolean(sellRequestData?.id)}
                                            value={value}
                                            disablePortal
                                            filterOptions={(options) => options}
                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    label={`${t("CUSTOMER")} ${sellRequestData?.id ? "" : t("SEARCHBYUSERNAME")}`}
                                                    error={errors?.customer?.id?.message || ""}
                                                    helperText={errors?.customer?.id?.message || ""}
                                                />
                                            )}
                                        />
                                    )}
                                />

                                {watch("customer")?.id && (
                                    <React.Fragment>
                                        {location?.state?.sellRequestData?.user_info == 1 ? (
                                            <Controller
                                                name="phone"
                                                defaultValue=""
                                                control={control}
                                                render={({ field }) => (
                                                    <TextField
                                                        {...field}
                                                        type="number"
                                                        InputProps={{ readOnly: true }}
                                                        label={t("CUSTOMERMOBILENUMBER")}
                                                        error={errors?.phone?.message || ""}
                                                        helperText={errors?.phone?.message || ""}
                                                    />
                                                )}
                                            />
                                        ) : (
                                            <Controller
                                                name="phone"
                                                defaultValue=""
                                                control={control}
                                                render={({ field }) => (
                                                    <TextField
                                                        {...field}
                                                        type="text"
                                                        InputProps={{ readOnly: true }}
                                                        label={t("CUSTOMERMOBILENUMBER")}
                                                        error={errors?.phone?.message || ""}
                                                        helperText={errors?.phone?.message || ""}
                                                    />
                                                )}
                                            />
                                        )}
                                        <Controller
                                            name="state"
                                            defaultValue=""
                                            control={control}
                                            render={({ field: { onChange, value } }) => (
                                                <Autocomplete
                                                    onChange={(event, item) => {
                                                        onChange(item);
                                                        if (item?.label == user?.data?.selected_store?.state) {
                                                            setIsSameState(true)
                                                        } else {
                                                            setIsSameState(false)
                                                        }
                                                    }}
                                                    value={value}
                                                    disablePortal
                                                    options={states}
                                                    renderInput={(params) => (
                                                        <TextField
                                                            {...params}
                                                            label={t("SUPPLYSTATE")}
                                                            error={errors?.state?.label?.message || ""}
                                                            helperText={errors?.state?.label?.message || ""}
                                                        />
                                                    )}
                                                />
                                            )}
                                        />
                                    </React.Fragment>
                                )}

                                <Controller
                                    name="full_address"
                                    defaultValue=""
                                    control={control}
                                    render={({ field }) => (
                                        <TextField
                                            {...field}
                                            type="text"
                                            label={t("DELIVERYADDRESS")}
                                            error={errors?.full_address?.message || ""}
                                            helperText={errors?.full_address?.message || ""}
                                        />
                                    )}
                                />
                            </div>

                            <SearchProducts
                                t={t}
                                products={products}
                                setProducts={setProducts}
                                setPrevValue={setValue}
                                prevErrors={errors}
                                isGstRequired={watch("isGstRequired")}
                            />

                            {products?.length > 0 && (
                                <Products
                                    t={t}
                                    user={user}
                                    products={products}
                                    errors={errors}
                                    setProducts={setProducts}
                                    control={control}
                                    setValue={setValue}
                                    isSameState={isSameState}
                                    isGstRequired={watch("isGstRequired")}
                                />
                            )}

                            {products?.length > 0 && user?.data?.selected_store?.able_to_cashback && (
                                <FuseInformation
                                    variant="error"
                                    content={t("PENDINGCASHBACKMSG")}
                                />
                            )}

                            {products?.length > 0 && (
                                <Summary
                                    t={t}
                                    watch={watch}
                                    user={user}
                                    errors={errors}
                                    control={control}
                                    setValue={setValue}
                                    setSelectedPayment={setSelectedPayment}
                                    clearErrors={clearErrors}
                                />
                            )}

                            {products?.length > 0 && (
                                <div className="mt-10">
                                    <FormControl>
                                        <FormLabel component="legend"> {t("CHOOSEPAYMENTMETHOD")} </FormLabel>
                                        <RadioGroup
                                            row
                                            aria-labelledby="demo-row-radio-buttons-group-label"
                                            name="row-radio-buttons-group"
                                            value={selectedPayment}
                                            onChange={(e) => {
                                                setSelectedPayment(e.target.value)
                                                setValue("payment_method", e.target.value)
                                                clearErrors("payment_method", "")
                                            }}
                                        >
                                            {paymentMethods?.map((item, index) => {
                                                const showCredit = item?.id == 'Credit' && watch("payable_amount") && watch("payable_amount") != 0
                                                return !showCredit && (
                                                    <FormControlLabel
                                                        key={index}
                                                        value={item?.id}
                                                        control={<Radio />}
                                                        label={item?.id}
                                                        disabled={!watch("payable_amount") || watch("payable_amount") == 0}
                                                    />
                                                )
                                            })}
                                        </RadioGroup>
                                    </FormControl>
                                    {errors?.payment_method?.message && <Typography className="text-red-600"> {errors?.payment_method?.message} </Typography>}
                                </div>
                            )}

                            {products?.length > 0 && (
                                <div className="mt-10">
                                    <FormControl>
                                        <FormLabel component="legend"> {t("CHOOSEDELIVERYSTATUS")} </FormLabel>
                                        <RadioGroup
                                            row
                                            aria-labelledby="demo-row-radio-buttons-group-label"
                                            name="row-radio-buttons-group"
                                            value={selectedDelivery}
                                            onChange={(e) => {
                                                setSelectedDelivery(e.target.value)
                                                setValue("deliver_status", e.target.value)
                                            }}
                                        >
                                            {deliver_status?.map((item, index) => (
                                                <FormControlLabel
                                                    key={index}
                                                    value={item?.id}
                                                    control={<Radio />}
                                                    label={t(item?.label)}
                                                />
                                            ))}
                                        </RadioGroup>
                                    </FormControl>
                                    {errors?.delivery_status?.message && <Typography className="text-red-600"> {errors?.delivery_status?.message} </Typography>}
                                </div>
                            )}

                            {products?.length > 0 && (
                                <React.Fragment>
                                    <div>
                                        {watch("payment_method") == 'Cheque' && !cheque && (
                                            <div className="my-10">
                                                <Box
                                                    sx={{
                                                        backgroundColor: (theme) =>
                                                            theme.palette.mode === "light"
                                                                ? lighten(theme.palette.background.default, 0.4)
                                                                : lighten(theme.palette.background.default, 0.02),
                                                    }}
                                                    component="label"
                                                    htmlFor="button-file"
                                                    className={clsx("productImageUpload flex items-center justify-center relative w-128 h-128 rounded-md mx-12 overflow-hidden cursor-pointer shadow hover:shadow-lg", errors?.cheque ? "border-red-600" : "")}
                                                >
                                                    <input
                                                        accept="image/*"
                                                        className="hidden"
                                                        id="button-file"
                                                        type="file"
                                                        onChange={handleChequeUpload}
                                                    />
                                                    <div className={clsx("grid gap-3", errors?.cheque ? "text-red-600" : "")}>
                                                        <FuseSvgIcon className="mx-auto my-0">heroicons-outline:cloud-upload</FuseSvgIcon>
                                                        <Typography> {t("UPLOADCHEQUE")} </Typography>
                                                    </div>
                                                </Box>
                                                {errors?.cheque && <Typography className="text-red-600"> {errors?.cheque?.message} </Typography>}
                                            </div>
                                        )}

                                        {cheque && (
                                            <div className="mt-10">
                                                <img
                                                    alt=""
                                                    src={cheque && URL.createObjectURL(cheque)}
                                                    className="w-[400px] h-[250px]"
                                                />
                                                <Button onClick={() => setCheque(null)}>
                                                    {t("REMOVE")}
                                                </Button>
                                            </div>
                                        )}
                                    </div>

                                    <div className="mt-20 grid md:grid-cols-3 gap-20">
                                        {(selectedPayment == 'Credit' || selectedPayment == 'Cheque') && (
                                            <Controller
                                                name="due_date"
                                                control={control}
                                                defaultValue=""
                                                render={({ field }) => (
                                                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                                                        <DemoContainer components={["DatePicker", "DatePicker"]}>
                                                            <DatePicker
                                                                className="w-full"
                                                                {...field}
                                                                format="DD-MM-YYYY"
                                                                label={t("DUEDATE")}
                                                                minDate={dayjs()}
                                                                slotProps={{
                                                                    textField: {
                                                                        helperText: errors?.due_date?.message || "",
                                                                        error: errors?.due_date?.message || "",
                                                                    },
                                                                }}
                                                            />
                                                        </DemoContainer>
                                                    </LocalizationProvider>
                                                )}
                                            />
                                        )}
                                        {selectedPayment == 'Cheque' && (
                                            <Controller
                                                name="cheque_no"
                                                defaultValue=""
                                                control={control}
                                                render={({ field }) => (
                                                    <TextField
                                                        {...field}
                                                        type="number"
                                                        label={t("CHEQUENUMBER")}
                                                        error={errors?.cheque_no?.message || ""}
                                                        helperText={errors?.cheque_no?.message || ""}
                                                    />
                                                )}
                                            />
                                        )}
                                    </div>
                                </React.Fragment>
                            )}

                            {products?.length > 0 && (
                                <div className="grid md:grid-cols-3 gap-10 mt-20">
                                    <Controller
                                        name="remark"
                                        defaultValue=""
                                        control={control}
                                        render={({ field }) => (
                                            <TextField
                                                {...field}
                                                type="text"
                                                label={t("SELLNOTE")}
                                                className="w-full"
                                                error={errors?.remark?.message || ""}
                                                helperText={errors?.remark?.message || ""}
                                            />
                                        )}
                                    />
                                </div>
                            )}

                            {products?.length > 0 && (
                                <div className="flex gap-10 justify-end w-full mt-20">
                                    {(requested_sell_id || sellRequestData) && (
                                        <Button
                                            type="submit"
                                            name="draft"
                                            color="secondary"
                                            variant="contained"
                                            disabled={
                                                Boolean(loading) ||
                                                Boolean(watch("priceErrors")?.some(el => el != '')) ||
                                                Boolean(watch("cashbackErrors")?.some(el => el != ''))
                                            }
                                        >
                                            {t("SAVEASDRAFT")}
                                        </Button>
                                    )}

                                    <Button
                                        type="submit"
                                        color="secondary"
                                        variant="contained"
                                        disabled={
                                            Boolean(loading) ||
                                            Boolean(watch("priceErrors")?.some(el => el != '')) ||
                                            Boolean(watch("cashbackErrors")?.some(el => el != ''))
                                        }
                                    >
                                        {t("COMPLETECART")}
                                    </Button>
                                </div>
                            )}
                        </div>
                    )
                }
            />
        </form>
    )
}

export default AccountingSell