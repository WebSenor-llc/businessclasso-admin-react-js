import FuseLoading from "@fuse/core/FuseLoading"
import FusePageCarded from "@fuse/core/FusePageCarded"
import { yupResolver } from "@hookform/resolvers/yup"
import React, { useEffect, useState } from "react"
import { useForm, Controller } from "react-hook-form"
import { useNavigate, useLocation } from "react-router-dom"
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader"
import { schema } from "./schema"
import { TextField, Autocomplete, Button, Typography, lighten, Box, FormControl, FormLabel, RadioGroup, FormControlLabel, Radio, } from "@mui/material"
import store from "app/store/index"
import Products from "./Products"
import apiService from "src/app/services/apiService/apiService"
import { showMessage } from "app/store/fuse/messageSlice"
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs"
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import FuseSvgIcon from "@fuse/core/FuseSvgIcon"
import dayjs from "dayjs"
import clsx from "clsx"
import SearchProducts from "./search-product/SearchProducts"
import Summary from "./Summary"
import AppConfig from "src/utils/appConfig"
import FuseInformation from "src/app/common/information/FuseInformation"
import { useTranslation } from "react-i18next"

const deliver_status = [{ id: "Pending", label: "PENDING" },
{ id: "Dispatched", label: "DISPATCHED" },
{ id: "Delivered", label: "DELIVERED" },]

const gst_options = [{
    id: "GST",
    label: "GST/Non GST (with accounting & inventories)"
},
{
    id: 'Non GST',
    label: "Non GST (without accounting & inventories)"
}]

const defaultValues = {
    cheque: '',
    products: [],
    sale_total: 0,
    payable_amount: 0,
    state: { id: '', label: '' },
    customer: { id: '', label: '' },
    gst_category: { id: '', label: '' },
    delivery_status: 'Delivered',
    payment_method: 'Cash',
    priceErrors: [],
    isTaxRequired: false,
    isSameState: false,
}

function NewQuickSaleForm() {
    const { t } = useTranslation("manage-sale")
    const navigate = useNavigate()
    const { user, userConfig } = store.getState()
    const location = useLocation()
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(false)
    const [customers, setCustomers] = useState([])
    const [customerLoading, setCustomerLoading] = useState(false)
    const [debounceTimer, setDebounceTimer] = useState(null);
    const [paymentMethods, setPaymentMethods] = useState([])
    const [cheque, setCheque] = useState(null)
    const [states, setStates] = useState([])
    const [itemType, setItemType] = useState("Product")
    const [isRecorded, setIsRecorded] = useState(false)
    const [selectedPayment, setSelectedPayment] = useState('Cash')
    const [selectedDelivery, setSelectedDelivery] = useState('Delivered')
    const [selectedCustomer, setSelectedCustomer] = useState(null)
    const [requestedCustomer, setRequestedCustomer] = useState(null)
    const { handleSubmit, control, watch, setValue, clearErrors, formState: { errors } } =
        useForm({ defaultValues, mode: 'onChange', resolver: yupResolver(schema) })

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
            apiService.getDropdownDataWithPagination(`customer-list?store_id=${user?.data?.selected_store?.id}`, searchedText).then(res => {
                if (res?.code == 200) {
                    const non_registered = []
                    res?.data?.customers?.map(item => {
                        let label = item?.name
                        if (item?.phone) {
                            label += `| ${item?.phone}`
                        }
                        non_registered.push({ id: item?.id, label, name: item?.name, phone: item?.phone, state: item?.state, isRegistered: false })
                    })
                    const registered = []
                    res?.data?.users?.map(item => {
                        const label = item?.name + " | " + item?.mobile
                        registered.push({
                            id: item?.id, label,
                            name: item?.name,
                            phone: item?.mobile,
                            state: item?.address?.state,
                            store_id: item?.store_id,
                            address: item?.address,
                            isRegistered: true
                        })
                    })
                    const totalCustomers = [...non_registered, ...registered]

                    if (totalCustomers.length) {
                        setCustomers(totalCustomers)
                    } else {
                        setValue("customer", { id: '', label: searchedText })
                        setSelectedCustomer({ id: '', label: searchedText, name: searchedText, isRegistered: false })
                    }
                }
            }).catch(error => console.log(error)).finally(() => setCustomerLoading(false))
        }, 1000)
        setDebounceTimer(timer)
    }

    function handleSelectCutomer(customer) {
        setValue("phone", customer?.phone || '')
        setValue("state", { id: '', label: customer?.state || '' })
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
            setValue("isSameState", true)
        } else {
            setValue("isSameState", false)
        }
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
        if (location?.state?.requested_customer) {
            const request_customer = location?.state?.requested_customer
            setValue("customer", { id: request_customer?.id || '', label: request_customer?.name || '' })
            setRequestedCustomer(request_customer)
            setSelectedCustomer({ ...request_customer, isRegistered: 1 })
            if (request_customer?.address?.state == user?.data?.selected_store?.state) {
                setValue("isSameState", true)
            }
        }
        if (location?.state?.sellRequestData?.user_info == 1) {
            setValue("phone", location?.state?.requested_customer?.mobile)
            setValue("state", { id: '', label: location?.state?.requested_customer?.address?.state || '' })
            const address = location?.state?.sellRequestData?.user?.address
            const area = address?.area ? address?.area + ", " : ""
            const city = address?.city ? address?.city + ", " : ""
            const state = address?.state ? address?.state + ", " : ""
            const country = address?.country ? address?.country + ", " : ""
            const pincode = address?.pincode
            const fullAddress = area + city + state + country + pincode
            setValue("full_address", fullAddress || "")
        } else {
            const phone = location?.state?.sellRequestData?.user?.mobile
            const encrypt = phone?.replace(/^\d{6}/, 'xxxxxx');
            setValue("phone", encrypt)
        }
        const payment_methods = []
        userConfig?.data?.payment_method?.forEach(item => {
            payment_methods.push({ id: item, label: item })
        })
        setPaymentMethods(payment_methods)
    }, [userConfig])

    function handleChequeUpload(e) {
        const file = e?.target?.files[0]
        if (file) {
            setCheque(file)
            setValue('cheque', 'uploaded')
            clearErrors('cheque')
        }
    }

    function createSale(id, _payload, data, createdCustomer) {
        _payload.append("quotation_id", id)
        _payload.append("sale_type", "quick_sale")
        _payload.append('ledger_type', data?.payment_method == 'Cash' ? "Cash" : "Bank")
        _payload.append("user_id", createdCustomer?.id || selectedCustomer?.id)
        _payload.append("supply_state", data?.state?.label)
        if (selectedCustomer?.store_id) {
            _payload.append("to_store_id", selectedCustomer?.store_id)
        }
        apiService.createSale(_payload).then(res => {
            if (res?.code == 200) {
                store.dispatch(showMessage({ message: res?.message, variant: "success" }))
                navigate("/apps/total-sale/list?default_tab=3")
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    function createQuotation(_payload, data, createdCustomer) {
        _payload.append("description", data?.remark)
        _payload.append("total", (parseFloat(data.sale_total))?.toFixed(2) || 0)
        apiService.createQuotation(_payload).then(res => {
            if (res?.code == 200) {
                createSale(res?.data?.id, _payload, data, createdCustomer)
            }
        }).catch(error => {
            console.log(error)
            setLoading(false)
        })
    }

    function createCustomer(data, _payload) {
        const _form = new FormData()
        _form.append("name", selectedCustomer?.name)
        _form.append("type", "Customer")
        _form.append("phone", data?.phone)
        _form.append('state', data?.state?.label)
        _form.append("store_id", user?.data?.selected_store?.id)
        apiService.createSupplier(_form).then((res) => {
            if (res?.code === 200) {
                createQuotation(_payload, data, res?.data)
            }
        }).catch((error) => console.log(error)).finally(() => setLoading(false));
    }

    function onSubmit(data) {
        setLoading(true)
        const _payload = new FormData()
        _payload.append("store_id", user?.data?.selected_store?.id)
        _payload.append("sale_total", data?.sale_total)
        _payload.append("payable_amount", (parseFloat(data?.payable_amount))?.toFixed(2) || 0)
        _payload.append("payment_method", selectedPayment)
        _payload.append("delivery_status", selectedDelivery)
        _payload.append("delivery_address", data?.full_address)
        if (data?.remark) {
            _payload.append("remark", data?.remark)
        }
        if (data?.customer?.id) {
            _payload.append("customer_id", selectedCustomer?.id)
        }
        _payload.append("customer_name", selectedCustomer?.name)
        _payload.append("is_user_registered", selectedCustomer?.isRegistered ? 1 : 0)
        if (data?.phone) {
            _payload.append("phone", data?.phone)
        }
        if (data?.state?.label) {
            _payload.append("state", data?.state?.label)
        }
        if (Number(data?.payable_amount) == Number(data?.sale_total)) {
            _payload.append("payment_status", "Paid")
        } else if (!Number(data?.payable_amount)) {
            _payload.append("payment_status", "Unpaid")
        } else {
            _payload.append("payment_status", "Partially")
        }
        if (data?.payment_method == 'Cheque') {
            _payload.append("cheque", cheque)
            _payload.append("cheque_no", data?.cheque_no)
            _payload.append("cheque_date", dayjs(data?.cheque_date).format("YYYY-MM-DD"))
        }

        products?.map((item, index) => {
            _payload.append(`product[${index}][id]`, item?.product?.id)
            _payload.append(`product[${index}][product_name]`, item?.product?.label)
            _payload.append(`product[${index}][qty]`, item?.qty)
            _payload.append(`product[${index}][price]`, (parseFloat(item?.per_unit_selling_price))?.toFixed(2))
            _payload.append(`product[${index}][tax_value]`, (parseFloat(item?.tax_value))?.toFixed(2) || 0)
            _payload.append(`product[${index}][tax_type]`, item?.tax_type || 0)
            _payload.append(`product[${index}][cashback]`, item?.cashback || 0)
            _payload.append(`product[${index}][cashback_type]`, item?.cashback_type || '')
            _payload.append(`product[${index}][item_type]`, item?.item_type)
            if (item?.imei) {
                _payload.append(`product[${index}][common_identifier]`, item?.imei)
            }
            if (item?.purchase_item_id) {
                _payload.append(`product[${index}][purchase_item_id]`, item?.purchase_item_id)
            }
            if (data?.gst_category?.id != 'GST') {
                _payload.append(`product[${index}][tax]`, 0)
            } else {
                _payload.append(`product[${index}][tax]`, item?.tax || 0)
            }
            if (item?.unit?.label) {
                _payload.append(`product[${index}][unit]`, item?.unit?.id || item?.unit?.label)
            }
        })
        
        if (isRecorded || data?.gst_category?.id == 'GST' || !products?.[0]?.isTaxEditable) {
            if (!selectedCustomer?.id) {
                createCustomer(data, _payload)
            } else {
                createQuotation(_payload, data)
            }
        } else {
            apiService.createQuickSale(_payload).then(res => {
                if (res?.code == 200) {
                    navigate("/apps/quick-sale/list")
                    store.dispatch(showMessage({ message: res?.message, variant: 'success' }))
                }
            }).catch(error => console.log(error)).finally(() => setLoading(false))
        }
    }

    useEffect(() => {
        if (products?.length && !products?.[0]?.isEditable) {
            setValue('gst_category', { id: 'GST', label: "GST/Non GST (with accounting & inventories)" })
        }
    }, [products])

    useEffect(() => {
        setIsRecorded(true)
        setValue("isTaxRequired", true)
    }, [watch("gst_category")])

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <FusePageCarded
                header={
                    <CommonFormHeader
                        title={t("QUICKSELL")}
                        navigateBack={() => navigate(-1)}
                        disabled={
                            Boolean(loading) ||
                            Boolean(watch("priceErrors")?.some(el => el != '')) ||
                            Boolean(watch("unitErrors")?.some(el => el != '')) ||
                            Boolean(watch("cashbackErrors")?.some(el => el != '')) ||
                            Boolean(watch("taxErrors")?.some(el => el != ''))
                        }
                        hideSaveButton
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
                                            onChange={(event, item) => {
                                                onChange(item);
                                                handleSelectCutomer(item)
                                            }}
                                            value={value}
                                            disablePortal
                                            freeSolo
                                            loading={Boolean(customerLoading)}
                                            onInputChange={(event, newInputValue) => {
                                                setCustomerLoading(true)
                                                if (event?.target.value === newInputValue) {
                                                    setValue("customer", {id: "", label: newInputValue})
                                                    fetCustomers(newInputValue)
                                                }
                                            }}
                                            readOnly={Boolean(requestedCustomer?.id)}
                                            options={customers}
                                            filterOptions={(options) => options}
                                            renderInput={(params) => (
                                                <TextField
                                                    {...params}
                                                    label={t("CUSTOMER")}
                                                    error={errors?.customer?.message || errors?.customer?.label?.message || ""}
                                                    helperText={errors?.customer?.message || errors?.customer?.label?.message || ""}
                                                />
                                            )}
                                        />
                                    )}
                                />

                                {location?.state?.sellRequestData?.user_info == 1 ? (
                                    <Controller
                                        name="phone"
                                        defaultValue=""
                                        control={control}
                                        render={({ field }) => (
                                            <TextField
                                                {...field}
                                                type="number"
                                                label={t("CUSTOMERMOBILENUMBER")}
                                                InputProps={{
                                                    readOnly: Boolean(location?.state?.sellRequestData?.user_info == 1) || Boolean(location?.state?.sellRequestData?.user_info == 0)
                                                }}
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
                                                type={location?.state?.sellRequestData?.user_info == 0 ? "text" : "number"}
                                                label={t("CUSTOMERMOBILENUMBER")}
                                                InputProps={{
                                                    readOnly: Boolean(location?.state?.sellRequestData?.user_info == 1) || Boolean(location?.state?.sellRequestData?.user_info == 0)
                                                }}
                                                error={errors?.phone?.message || ""}
                                                helperText={errors?.phone?.message || ""}
                                            />
                                        )}
                                    />
                                )}

                                {watch('gst_category')?.id == 'GST' && (
                                    <Controller
                                        name="state"
                                        defaultValue=""
                                        control={control}
                                        render={({ field: { onChange, value } }) => (
                                            <Autocomplete
                                                onChange={(event, item) => {
                                                    onChange(item);
                                                    if (item?.label == user?.data?.selected_store?.state) {
                                                        setValue("isSameState", true)
                                                    } else {
                                                        setValue("isSameState", false)
                                                    }
                                                }}
                                                value={value}
                                                disablePortal
                                                options={states}
                                                readOnly={Boolean(location?.state?.sellRequestData?.user_info == 1)}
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

                            <FormControl className="mt-20">
                                <FormLabel component="legend"> {t("CHOOSEITEMTYPE")} </FormLabel>
                                <RadioGroup
                                    row
                                    aria-labelledby="demo-row-radio-buttons-group-label"
                                    name="row-radio-buttons-group"
                                    value={itemType}
                                    onChange={(e) => setItemType(e.target.value)}
                                >
                                    <FormControlLabel value="Product" control={<Radio />} label={t("PRODUCT")} />
                                    <FormControlLabel value="Service" control={<Radio />} label={t("SERVICE")} />
                                </RadioGroup>
                            </FormControl>

                            <SearchProducts
                                t={t}
                                itemType={itemType}
                                products={products}
                                setProducts={setProducts}
                                setPrevValue={setValue}
                                prevErrors={errors}
                                isTaxRequired={watch("isTaxRequired")}
                            />

                            {products?.length > 0 && (
                                <Products
                                    t={t}
                                    user={user}
                                    products={products}
                                    setProducts={setProducts}
                                    setValue={setValue}
                                    isTaxRequired={watch("isTaxRequired")}
                                    isSameState={watch("isSameState")}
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
                                <div className="mt-20 grid grid-cols-4">
                                    <Controller
                                        name="gst_category"
                                        defaultValue=""
                                        control={control}
                                        render={({ field: { onChange, value } }) => (
                                            <Autocomplete
                                                onChange={(event, item) => {
                                                    onChange(item);
                                                }}
                                                disablePortal
                                                value={value}
                                                options={gst_options}
                                                readOnly={!products?.[0]?.isTaxEditable ? true : false}
                                                renderInput={(params) => (
                                                    <TextField
                                                        {...params}
                                                        label={t("SELLTYPE")}
                                                        error={errors?.gst_category?.id?.message || ""}
                                                        helperText={errors?.gst_category?.id?.message || ""}
                                                    />
                                                )}
                                            />
                                        )}
                                    />
                                </div>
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
                                                                label={selectedPayment == 'Cheque' ? t("CHEQUEDATE") : t("DUEDATE")}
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
                                <div className="flex justify-end w-full mt-20">
                                    <Button
                                        type="submit"
                                        color="secondary"
                                        variant="contained"
                                        disabled={
                                            Boolean(loading) ||
                                            Boolean(watch("priceErrors")?.some(el => el != '')) ||
                                            Boolean(watch("unitErrors")?.some(el => el != '')) ||
                                            Boolean(watch("cashbackErrors")?.some(el => el != '')) ||
                                            Boolean(watch("taxErrors")?.some(el => el != ''))
                                        }
                                    >
                                        {t("COMPLETEQUICKSELL")}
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

export default NewQuickSaleForm