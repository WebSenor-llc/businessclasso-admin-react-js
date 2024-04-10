import FuseLoading from "@fuse/core/FuseLoading"
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound"
import FusePageCarded from "@fuse/core/FusePageCarded"
import React, { useEffect, useState } from "react"
import { useForm, Controller } from "react-hook-form"
import { useNavigate, useLocation, useParams } from "react-router-dom"
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader"
import { defaultValues, delivery_status, schema } from "./options"
import { TextField, Typography, Button, Box, lighten, FormControl, FormLabel, RadioGroup, FormControlLabel, Radio, } from "@mui/material"
import DropdownPagination from "src/app/common/dropdown-pagination/DropdownPagination"
import FuseCreateButton from "src/app/common/common-create-button/FuseCreateButton"
import dayjs from "dayjs"
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs"
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import store from "app/store/index"
import FuseSvgIcon from "@fuse/core/FuseSvgIcon"
import clsx from "clsx"
import ProductModal from "./ProductModal"
import { yupResolver } from "@hookform/resolvers/yup"
import Products from "./Products"
import { showMessage } from "app/store/fuse/messageSlice"
import apiService from "src/app/services/apiService/apiService"
import Summary from "./Summary"
import { useTranslation } from "react-i18next"

function PurchaseForm() {
    const { t } = useTranslation("purchase")
    const navigate = useNavigate()
    const location = useLocation()
    const sold_id = location?.state?.sold_id
    const queryParams = new URLSearchParams(location?.search)
    const invoiceId = queryParams?.get("invoice_id")
    const { purchase_id, sell_id } = useParams()
    const { user, userConfig } = store.getState()
    const [loading, setLoading] = useState(false)
    const [noDataFound, setNoDataFound] = useState(false)
    const [paymentMethods, setPaymentMethods] = useState([])
    const [selectedPayment, setSelectedPayment] = useState('Cash')
    const [selectedDelivery, setSelectedDelivery] = useState('Received')
    const [cheque, setCheque] = useState(null)
    const [products, setProducts] = useState([])
    const [showModal, setShowModal] = useState(false)
    const [editProduct, setEditProduct] = useState({ show: false, product: null })
    const { handleSubmit, control, setValue, watch, clearErrors, formState: { errors } }
        = useForm({ mode: 'onChange', defaultValues, resolver: yupResolver(schema) })

    function getPurchaseDetails() {
        setLoading(true);
        apiService.getPuchaseById(purchase_id).then((res) => {
            if (res?.status === 200) {
                if (!res?.data) {
                    setNoDataFound(true);
                }
                setValue("supplier_id", {
                    id: res?.data?.supplier?.id,
                    label: res?.data?.supplier?.name,
                });
                setValue("delivery_status", res?.data?.delivery_status)
                setValue("remark", res?.data?.remark || "")
                setValue("purchase_paid", res?.data?.purchase_paid);
                if (res?.data?.date) {
                    setValue("date", dayjs(res?.data?.date));
                }
                setValue("due_date", dayjs(res?.data?.due_date));
                setValue("invoice_no", res?.data?.invoice_no)
                setValue("payment_method", res?.data?.payment_method)
                setSelectedPayment(res?.data?.payment_method)
                const tempDynamicFields = [];
                let total = 0
                res?.data?.purchaseitem?.map((item, proIndex) => {
                    const exclusivePurchasePrice = parseFloat(item?.per_product_price) + parseFloat(item?.tax_value || 0)
                    const exclusiveSellPrice = parseFloat(item?.selling_price) + parseFloat(item?.sell_tax_value || 0)

                    tempDynamicFields.push({
                        proIndex,
                        master_product_id: item?.product?.master_product_id,
                        purchase_item_id: item?.id,
                        unit_id: { id: item?.units?.id || '', label: item?.units?.name || '' },
                        tax: { id: item?.tax || '', label: item?.tax || '' },
                        product_id: { id: item?.product?.id || '', label: item?.product?.name || '' },
                        qty: item?.qty_stock,
                        amount: parseFloat(item?.per_product_price),
                        per_product_price: parseFloat(item?.per_product_price),
                        per_unit_purchase_price: item?.tax_type == "inclusive" ? parseFloat(item?.per_product_price) : parseFloat(exclusivePurchasePrice),
                        per_unit_selling_price: item?.tax_type == "inclusive" ? parseFloat(item?.selling_price) : parseFloat(exclusiveSellPrice),
                        alert_stock: item?.alert_stock,
                        selling_price: item?.selling_price,
                        mfg_date: dayjs(item?.mfg_date),
                        expiry_date: item?.expiry_date ? dayjs(item?.expiry_date) : '',
                        fix_cashback_amount: item?.fix_cashback_amount,
                        tax_type: item?.tax_type,
                        tax_value: item?.tax_value || 0,
                        sell_tax_value: item?.sell_tax_value || 0,
                        rack_no: item?.rack_no,
                        hsn_code: { id: item?.hsn_code || '', label: item?.hsn_code || '' },
                        cashback_type: item?.cashback_type || "Fixed",
                        batch_no: item?.batch_no,
                        barcode_no: item?.product?.master_product?.barcode_no,
                        row_no: item?.row_no,
                        box_no: item?.box_no,
                        floor_no: item?.floor_no,
                        imei: item?.common_identifier,
                        is_imei: item?.common_identifier ? true : false,
                    });
                    total += parseInt(item?.per_product_price) * parseInt(item?.qty_stock)
                });
                setValue('total', res?.data?.purchase_total)
                setProducts(tempDynamicFields);
            }
        }).catch((error) => console.log(error)).finally(() => setLoading(false));
    }

    function getSellData() {
        setLoading(true)
        apiService.getSaleById(sell_id).then(res => {
            if (res?.code == 200) {
                setValue("payment_method", res?.data?.payment_method)
                setSelectedPayment(res?.data?.payment_method)
                setValue("remark", res?.data?.description || "")
                setValue("invoice_no", res?.data?.invoice_no)
                const product_array = res?.data?.saleitem
                const temp = []
                let total = 0
                product_array?.map((item, proIndex) => {
                    if (item?.item_type == 'Product') {
                        const exclusivePurchasePrice = parseFloat(item?.per_product_price) + parseFloat(item?.tax_value || 0)
                        const qty = Math.abs(Number(item?.product?.qty))

                        temp.push({
                            qty,
                            proIndex,
                            master_product_id: item?.product?.master_product_id,
                            sell_item_id: item?.id,
                            product_id: { id: item?.product?.id || '', label: item?.product?.name || '' },
                            amount: item?.per_product_price * qty,
                            per_product_price: parseFloat(item?.per_product_price) || 0,
                            per_unit_purchase_price: item?.tax_type == "inclusive" ? parseFloat(item?.per_product_price) : parseFloat(exclusivePurchasePrice),
                            per_unit_selling_price: item?.tax_type == "inclusive" ? parseFloat(item?.per_product_price) : parseFloat(exclusivePurchasePrice),
                            selling_price: parseFloat(item?.per_product_price) || 0,
                            cashback_type: item?.cashback_type || 'Fixed',
                            fix_cashback_amount: item?.fix_cashback_amount,
                            tax: { id: item?.tax || item?.product?.tax || 0, label: item?.tax || item?.product?.tax || 0 },
                            unit_id: { id: item?.product?.unit?.id || '', label: item?.product?.unit?.name || '' },
                            tax_type: item?.tax_type || 'inclusive',
                            tax_value: item?.tax_value || 0,
                            sell_tax_value: item?.tax_value || 0,
                            hsn_code: { id: item?.product?.hsn_code || '', label: item?.product?.hsn_code || '' },
                            barcode_no: item?.product?.barcode_no,
                            orignal_qty: qty,
                            imei: item?.common_identifier,
                            is_imei: item?.common_identifier ? true : false,
                        })
                        let price = 0
                        if (item?.tax_type == "exclusive") {
                            price = item?.per_product_price
                        } else {
                            price = parseFloat(item?.per_product_price) + (parseFloat(item?.tax_value) || 0)
                        }
                        total += parseFloat(price) * qty
                    }
                })
                setValue("total", (parseFloat(total))?.toFixed(2))
                setValue('purchase_paid', (parseFloat(total))?.toFixed(2) || 0)
                setProducts(temp)
                setValue("products", temp)
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    useEffect(() => {
        if (purchase_id) {
            getPurchaseDetails();
            setValue("purchase_id", true);
        }
        if (sell_id) {
            getSellData()
        }
        const payment_methods = []
        userConfig?.data?.payment_method?.forEach(item => {
            payment_methods.push({ id: item, label: item })
        })
        setPaymentMethods(payment_methods)
    }, [userConfig]);

    function handleChequeUpload(e) {
        const file = e.target.files[0]
        if (file) {
            setCheque(file)
            setValue('cheque', 'uploaded')
            clearErrors('cheque')
        }
    }

    function onSubmit(data) {
        setLoading(true)
        const _payload = new FormData()
        _payload.append('date', dayjs(data?.date).format('YYYY-MM-DD') || '')
        _payload.append('supplier_id', data?.supplier_id?.id)
        _payload.append('store_id', user?.data?.selected_store?.id)
        _payload.append('purchase_paid', (parseFloat(data?.purchase_paid))?.toFixed(2) || 0)
        _payload.append('purchase_total', (parseFloat(data?.total))?.toFixed(2) || 0)
        _payload.append("payment_method", selectedPayment)
        _payload.append('ledger_type', selectedPayment == 'Cash' ? "Cash" : "Bank")
        _payload.append("remark", data?.remark)
        _payload.append('delivery_status', selectedDelivery)
        if (sold_id || invoiceId) {
            _payload.append("sale_id", sold_id || invoiceId)
            _payload.append("is_purchase_settled", 1)
        } else {
            _payload.append("is_purchase_settled", 0)
        }
        if (selectedPayment == 'Credit') {
            _payload.append('due_date', dayjs(data?.due_date).format('YYYY-MM-DD') || '')
        }
        if (data?.invoice_no) {
            _payload.append('invoice_no', data?.invoice_no)
        }
        if (Number(data?.purchase_paid) == Number(data?.total)) {
            _payload.append('payment_status', "Paid")
        } else if (!Number(data?.purchase_paid)) {
            _payload.append('payment_status', "Unpaid")
        } else {
            _payload.append('payment_status', "Partially")
        }
        const key = purchase_id ? "purchase_items" : "product"
        products?.map((item, index) => {
            _payload.append(`${key}[${index}][qty]`, item?.qty)
            if (purchase_id) {
                _payload.append(`${key}[${index}][purchase_item_id]`, item?.purchase_item_id)
            }
            _payload.append(`${key}[${index}][id]`, item?.product_id?.id)
            if (item?.tax_type == 'inclusive') {
                _payload.append(`${key}[${index}][purchase_price]`, (parseFloat(item?.per_unit_purchase_price))?.toFixed(2) || 0)
                _payload.append(`${key}[${index}][per_product_price]`, (parseFloat(item?.per_unit_purchase_price))?.toFixed(2) || 0)
                _payload.append(`${key}[${index}][selling_price]`, (parseFloat(item?.per_unit_selling_price))?.toFixed(2) || 0)
            } else {
                _payload.append(`${key}[${index}][purchase_price]`, (parseFloat(item?.amount))?.toFixed(2) || 0)
                _payload.append(`${key}[${index}][per_product_price]`, (parseFloat(item?.amount))?.toFixed(2) || 0)
                _payload.append(`${key}[${index}][selling_price]`, (parseFloat(item?.selling_price))?.toFixed(2) || 0)
            }
            _payload.append(`${key}[${index}][tax_value]`, (parseFloat(item?.tax_value))?.toFixed(2) || 0)
            _payload.append(`${key}[${index}][sell_tax_value]`, (parseFloat(item?.sell_tax_value))?.toFixed(2) || 0)
            _payload.append(`${key}[${index}][unit_id]`, item?.unit_id?.id)
            _payload.append(`${key}[${index}][alert_stock]`, item?.alert_stock || 0)
            _payload.append(`${key}[${index}][fix_cashback_amount]`, item?.fix_cashback_amount || 0)
            _payload.append(`${key}[${index}][tax]`, item?.tax?.id || 0)
            if (typeof item?.hsn_code == "object") {
                _payload.append(`${key}[${index}][hsn_code]`, item?.hsn_code?.label || "")
            } else {
                _payload.append(`${key}[${index}][hsn_code]`, item?.hsn_code || "")
            }
            _payload.append(`${key}[${index}][batch_no]`, item?.batch_no || '')
            _payload.append(`${key}[${index}][rack_no]`, item?.rack_no || '')
            _payload.append(`${key}[${index}][tax_type]`, item?.tax_type || '')
            _payload.append(`${key}[${index}][cashback_type]`, item?.cashback_type || '')
            _payload.append(`${key}[${index}][barcode_no]`, item?.barcode_no || '')
            _payload.append(`${key}[${index}][floor_no]`, item?.floor_no || '')
            _payload.append(`${key}[${index}][box_no]`, item?.box_no || '')
            _payload.append(`${key}[${index}][row_no]`, item?.row_no || '')
            if (item?.expiry_date && item?.expiry_date != 'Invalid Date') {
                _payload.append(`${key}[${index}][expiry_date]`, dayjs(item?.expiry_date).format("YYYY-MM-DD"))
            }
            if (item?.sell_item_id) {
                _payload.append(`${key}[${index}][sale_item_id]`, item?.sell_item_id || '')
            }
            if (item?.imei) {
                _payload.append(`${key}[${index}][common_identifier]`, item?.imei || '')
            }
        })
        if (!purchase_id) {
            apiService.createPurchase(_payload).then((res) => {
                if (res?.code == 200) {
                    navigate("/apps/manage-purchase/list");
                    store.dispatch(
                        showMessage({ message: res?.message, variant: "success" })
                    );
                }
            }).catch((error) => console.log(error)).finally(() => setLoading(false));
        } else {
            _payload.append("purchase_id", purchase_id);
            _payload.append("_method", "PUT");
            apiService.updatePurchase(purchase_id, _payload).then((res) => {
                if (res?.code == 200) {
                    navigate("/apps/manage-purchase/list");
                    store.dispatch(
                        showMessage({ message: res?.message, variant: "success" })
                    );
                }
            }).catch((error) => console.log(error)).finally(() => setLoading(false));
        }
    }

    return noDataFound ? (
        <FuseNoDataFound title={"Data"} />
    ) : (
        <React.Fragment>
            <form onSubmit={handleSubmit(onSubmit)}>
                <FusePageCarded
                    header={
                        <CommonFormHeader
                            navigateBack={() => navigate(-1)}
                            title={t("PURCHASE")}
                            disabled={loading || Object.keys(errors)?.length}
                            id={purchase_id}
                        />
                    }
                    content={
                        loading ? (
                            <FuseLoading />
                        ) : (
                            <div className="p-16 sm:p-24 min-h-[60vh]">
                                <div className="grid lg:grid-cols-3 gap-10 mt-10">
                                    <div className="mx-4 mt-8 mb-16">
                                        <Controller
                                            name="supplier_id"
                                            defaultValue=""
                                            control={control}
                                            render={({ field: { onChange, value } }) => (
                                                <DropdownPagination
                                                    label={t("SUPPLIER")}
                                                    onChange={(event, item) => {
                                                        onChange(item);
                                                        setValue("supplier_id", item);
                                                    }}
                                                    value={value}
                                                    resource="supplier"
                                                    errors={errors?.supplier_id || ""}
                                                    helperText={errors?.supplier_id?.id?.message || ""}
                                                />
                                            )}
                                        />
                                        <FuseCreateButton title={t("CREATESUPPLIER")} url={"/apps/my-supplier/form"} />
                                    </div>

                                    {products?.length > 0 && (
                                        <React.Fragment>
                                            <Controller
                                                name="date"
                                                control={control}
                                                defaultValue={dayjs()}
                                                render={({ field }) => (
                                                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                                                        <DemoContainer components={["DatePicker", "DatePicker"]}>
                                                            <DatePicker
                                                                className="w-full"
                                                                {...field}
                                                                format="DD-MM-YYYY"
                                                                label={t("PURCHASEDATE")}
                                                                slotProps={{
                                                                    textField: {
                                                                        helperText: errors?.date?.message || "",
                                                                        error: errors?.date?.message || "",
                                                                    },
                                                                }}
                                                            />
                                                        </DemoContainer>
                                                    </LocalizationProvider>
                                                )}
                                            />

                                            <Controller
                                                name="remark"
                                                defaultValue=""
                                                control={control}
                                                render={({ field }) => (
                                                    <TextField
                                                        {...field}
                                                        className="mx-4 mt-8 mb-16"
                                                        label={t("PURCHASENOTE")}
                                                        type="text"
                                                        variant="outlined"
                                                        error={errors?.remark || ""}
                                                        helperText={errors?.remark?.message || ""}
                                                    />
                                                )}
                                            />

                                            <Controller
                                                name="invoice_no"
                                                defaultValue=""
                                                control={control}
                                                render={({ field }) => (
                                                    <TextField
                                                        {...field}
                                                        className="mx-4 mt-8 mb-16"
                                                        label={t("INVOICENUMBER")}
                                                        type="text"
                                                        variant="outlined"
                                                    />
                                                )}
                                            />
                                        </React.Fragment>
                                    )}
                                </div>

                                {!purchase_id && !sell_id && (
                                    <div className="mt-20">
                                        <Button
                                            className="whitespace-nowrap mx-4"
                                            variant={errors?.products ? "outlined" : "contained"}
                                            color={errors?.products ? "error" : "secondary"}
                                            onClick={() => setShowModal(true)}
                                        >
                                            + {t("ADDPRODUCTS")}
                                        </Button>
                                        {errors?.products?.message && (<Typography className="mt-5 text-red-600 text-sm"> {errors?.products?.message} </Typography>)}
                                    </div>
                                )}

                                {products?.length > 0 && (
                                    <Products
                                        t={t}
                                        user={user}
                                        clearErrors={clearErrors}
                                        purchase_id={purchase_id}
                                        products={products}
                                        errors={errors}
                                        setProducts={setProducts}
                                        control={control}
                                        setValue={setValue}
                                        sell_id={sell_id || invoiceId}
                                        setEditProduct={setEditProduct}
                                    />
                                )}

                                {products?.length > 0 && (
                                    <Summary
                                        t={t}
                                        purchase_id={purchase_id}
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
                                                    const showCredit = item?.id == 'Credit' && watch("purchase_paid") && watch("purchase_paid") != 0
                                                    return !showCredit && (
                                                        <FormControlLabel
                                                            key={index}
                                                            value={item?.id}
                                                            control={<Radio />}
                                                            label={item?.id}
                                                            disabled={purchase_id || !watch("purchase_paid") || watch("purchase_paid") == 0}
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
                                                    setValue("delivery_status", e.target.value)
                                                }}
                                            >
                                                {delivery_status?.map((item, index) => (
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
                                                            <Typography>Upload Cheque</Typography>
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
                                            {selectedPayment == 'Credit' && (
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
                                                                    label="Due Date"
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
                                        </div>
                                    </React.Fragment>
                                )}

                                {products?.length > 0 && (
                                    <div className="flex justify-end w-full mt-20">
                                        <Button
                                            type="submit"
                                            color="secondary"
                                            variant="contained"
                                            disabled={loading || Object.keys(errors)?.length}
                                        >
                                            Submit
                                        </Button>
                                    </div>
                                )}
                            </div>
                        )
                    }
                />
            </form>

            {(showModal || editProduct?.show) && (
                <ProductModal
                    t={t}
                    user={user}
                    show={showModal || editProduct?.show}
                    setShow={setShowModal}
                    products={products}
                    setProducts={setProducts}
                    setPrevValue={setValue}
                    clearPrevErrors={clearErrors}
                    purchase_id={purchase_id}
                    editProduct={editProduct}
                    setEditProduct={setEditProduct}
                    sell_id={sell_id}
                />
            )}
        </React.Fragment>
    )
}

export default PurchaseForm