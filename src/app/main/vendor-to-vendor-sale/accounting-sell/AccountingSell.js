import { yupResolver } from "@hookform/resolvers/yup"
import store from "app/store/index"
import React, { useEffect, useState } from "react"
import { useForm, Controller } from "react-hook-form"
import { useNavigate, useLocation, useParams } from "react-router-dom"
import { schema } from "./schema"
import ProductModal from "./ProductModal"
import FusePageCarded from "@fuse/core/FusePageCarded"
import FuseLoading from "@fuse/core/FuseLoading"
import { TextField, Autocomplete, Typography, Button, lighten, Box } from "@mui/material"
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader"
import DropdownPagination from "src/app/common/dropdown-pagination/DropdownPagination"
import apiService from "src/app/services/apiService/apiService"
import Products from "./Products"
import clsx from "clsx"
import FuseSvgIcon from "@fuse/core/FuseSvgIcon"
import dayjs from "dayjs"
import { showMessage } from "app/store/fuse/messageSlice"
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers"
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs"
import { DemoContainer } from "@mui/x-date-pickers/internals/demo"

const defaultValues = {
    isRequestedUser: false,
    sell_for: { id: '', label: '' },
    customer_id: { id: '', label: '' },
    vendor_id: { id: '', label: '' },
    payment_method: { id: '', label: '' },
    delivery_status: { id: 'Pending', label: 'Pending' },
    products: []
}

function AccountingSell() {
    const navigate = useNavigate()
    const { requested_sell_id } = useParams()
    const { user, userConfig } = store.getState()
    const [loading, setLoading] = useState(false)
    const [products, setProducts] = useState([])
    const [productOptions, setProductOptions] = useState([])
    const [allProducts, setAllProducts] = useState([])
    const [paymentMethods, setPaymentMethods] = useState([])
    const [debounceTime, setDebounceTime] = useState(null)
    const [productsLoading, setProductsLoading] = useState(false)
    const [cheque, setCheque] = useState(null)
    const [showModal, setShowModal] = useState(false)
    const { handleSubmit, control, setValue, watch, clearErrors, formState: { errors } }
        = useForm({ mode: 'onChange', defaultValues, resolver: yupResolver(schema) })

    function fetchProducts() {
        setLoading(true)
        apiService.getProductsByStore(user?.data?.selected_store_id).then(res => {
            if (res?.code == 200) {
                const temp = []
                res?.data?.map(item => {
                    temp.push({
                        id: item?.id,
                        label: item?.name,
                        price: item?.price,
                        purchase_item_id: item?.purchase_item_id,
                        selling_price: item?.selling_price,
                        stock: item?.total_qty,
                        tax: item?.tax,
                        cashback_type: item?.purchase_item?.cashback_type,
                        fix_cashback_amount: item?.purchase_item?.fix_cashback_amount,
                        barcode_no: item?.master_product?.barcode_no,
                        purchase_item: item?.purchase_item
                    })
                })
                setProductOptions(temp)
                setAllProducts(temp)
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    useEffect(() => {
        fetchProducts()
        const payment_methods = []
        userConfig?.data?.payment_method?.forEach(item => {
            payment_methods.push({ id: item, label: item })
        })
        setPaymentMethods(payment_methods)
    }, [userConfig])

    const handleChequeUpload = (e) => {
        const file = e.target.files[0]
        if (file) {
            setCheque(file)
            setValue('cheque', 'uploaded')
            clearErrors('cheque')
        }
    }

    function searchProductFromBarcode(barcode) {
        clearTimeout(debounceTime)
        setDebounceTime(
            setTimeout(() => {
                setProductsLoading(true)
                apiService.getProductsByStore(user?.data?.selected_store_id, barcode).then(res => {
                    if (res?.code == 200) {
                        const temp = []
                        res?.data?.map(item => {
                            temp.push({
                                id: item?.id,
                                label: item?.name,
                                price: item?.price,
                                purchase_item_id: item?.purchase_item_id,
                                selling_price: item?.selling_price,
                                stock: item?.total_qty,
                                tax: item?.tax,
                                cashback_type: item?.purchase_item?.cashback_type,
                                fix_cashback_amount: item?.purchase_item?.fix_cashback_amount,
                                barcode_no: item?.master_product?.barcode_no,
                                purchase_item: item?.purchase_item
                            })
                        })
                        setProductOptions(temp)
                    }
                }).catch(error => console.log(error)).finally(() => setProductsLoading(false))
            }, 500)
        )
    }

    function createSale(id, total, data) {
        const _payload = new FormData()
        _payload.append("sale_type", data?.sell_for?.id == 'Partner' ? "vendorToVendor" : "sale")
        _payload.append("quotation_id", id)
        _payload.append("sale_total", total)
        _payload.append("payable_amount", data?.payable_amount)
        _payload.append("payment_method", data?.payment_method?.id)
        _payload.append('ledger_type', data?.payment_method?.id == 'Cash' ? "Cash" : "Bank")
        _payload.append("remark", data?.remark)
        _payload.append('delivery_status', data?.delivery_status?.id)
        if (data?.payment_method?.id == 'Credit') {
            _payload.append('cheque_date', dayjs(data?.due_date).format('YYYY-MM-DD'))
        }
        if (data?.payable_amount == total) {
            _payload.append('payment_status', "Paid")
        } else if (!data?.payable_amount) {
            _payload.append('payment_status', "Unpaid")
        } else {
            _payload.append('payment_status', "Partially")
        }
        if (data?.payment_method?.id == 'Cheque') {
            _payload.append("cheque_image", cheque)
            _payload.append("cheque_date", dayjs(data?.cheque_date).format("YYYY-MM-DD"))
        }
        apiService.createSale(_payload).then(res => {
            if (res?.code == 200) {
                store.dispatch(showMessage({ message: res?.message, variant: "success" }))
                navigate("/apps/total-sale/list")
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
                navigate("/apps/total-sale/list")
                store.dispatch(showMessage({ message: res?.message, variant: 'success' }))
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    function createQuotation(data, event) {
        const _payload = new FormData()
        _payload.append("title", "Vendor Sale")
        _payload.append("description", data?.remark)
        _payload.append("store_id", user?.data?.selected_store_id)
        _payload.append("payable_amount", data?.payable_amount)
        _payload.append('payment_method[0]', data?.payment_method?.id)
        _payload.append("total", data?.total)
        products?.map((item, index) => {
            _payload.append(`product[${index}][id]`, item?.product_id?.id)
            _payload.append(`product[${index}][price]`, item?.price)
            _payload.append(`product[${index}][qty]`, item?.quantity)
            _payload.append(`product[${index}][purchase_item_id]`, item?.purchase_item_id)
            _payload.append(`product[${index}][tax]`, item?.tax?.id || 0)
            _payload.append(`product[${index}][barcode_no]`, item?.barcode_no || '')
            _payload.append(`product[${index}][fix_cashback_amount]`, item?.fix_cashback_amount || 0)
            _payload.append(`product[${index}][cashback_type]`, item?.cashback_type)
            if (item?.quotation_product_id) {
                _payload.append(`product[${index}][quotation_product_id]`, item?.quotation_product_id)
            }
        })
        if (data?.payable_amount == data?.total) {
            _payload.append('payment_status', "Paid")
        } else if (!data?.payable_amount) {
            _payload.append('payment_status', "Unpaid")
        } else {
            _payload.append('payment_status', "Partially")
        }
        if (data?.payment_method?.id == 'Cheque') {
            _payload.append("cheque", cheque)
        }
        apiService.createQuotation(_payload).then(res => {
            if (res?.code == 200) {
                createSale(res?.data?.id, data?.total, data)
            }
        }).catch(error => {
            console.log(error)
            setLoading(false)
        })
    }

    function onSubmit(data, event) {
        setLoading(true)
        const _payload = new FormData()
        _payload.append('vendor_id', user?.data?.id)
        _payload.append("user_info", 1)
        _payload.append("accounting_sell", 1)
        _payload.append("from_store_id", user?.data?.selected_store_id)
        createQuotation(data, event)
    }

    return (
        <React.Fragment>
            <form onSubmit={handleSubmit(onSubmit)}>
                <FusePageCarded
                    header={
                        <CommonFormHeader
                            navigateBack={() => navigate(-1)}
                            loading={loading}
                            title={"Accounting Sell"}
                        />
                    }
                    content={
                        loading ? (
                            <FuseLoading />
                        ) : (
                            <div className="p-16 sm:p-24 min-h-[60vh]">
                                <div className="grid lg:grid-cols-3 gap-20 mt-10">
                                    <Controller
                                        name="sell_for"
                                        defaultValue=""
                                        control={control}
                                        render={({ field: { onChange, value } }) => (
                                            <Autocomplete
                                                options={[
                                                    {
                                                        id: "Customer",
                                                        label: "Customer"
                                                    },
                                                    {
                                                        id: "Partner",
                                                        label: "Partner"
                                                    },
                                                ]}
                                                onChange={(event, item) => {
                                                    onChange(item);
                                                    setValue("sell_for", item)
                                                }}
                                                value={value}
                                                renderInput={(params) => (
                                                    <TextField
                                                        {...params}
                                                        label={"Sell For"}
                                                        error={!!errors?.sell_for?.id}
                                                        helperText={errors?.sell_for?.id?.message}
                                                    />
                                                )}
                                            />
                                        )}
                                    />

                                    {watch("sell_for")?.id == 'Customer' && (
                                        <Controller
                                            name="customer_id"
                                            defaultValue=""
                                            control={control}
                                            render={({ field: { onChange, value } }) => (
                                                <DropdownPagination
                                                    label={"Customer"}
                                                    onChange={(event, item) => {
                                                        onChange(item);
                                                    }}
                                                    value={value}
                                                    resource="all-customers"
                                                    errors={Boolean(errors?.customer_id?.id)}
                                                    helperText={errors?.customer_id?.id?.message}
                                                />
                                            )}
                                        />
                                    )}

                                    {watch("sell_for")?.id == 'Partner' && (
                                        <Controller
                                            name="vendor_id"
                                            defaultValue=""
                                            control={control}
                                            render={({ field: { onChange, value } }) => (
                                                <DropdownPagination
                                                    label={"Partner"}
                                                    onChange={(event, item) => {
                                                        onChange(item);
                                                    }}
                                                    value={value}
                                                    resource="all-business"
                                                    errors={Boolean(errors?.vendor_id?.id)}
                                                    helperText={errors?.vendor_id?.id?.message}
                                                />
                                            )}
                                        />
                                    )}

                                    {watch("total") > 0 && (
                                        <React.Fragment>
                                            <Controller
                                                name="payment_method"
                                                defaultValue=""
                                                control={control}
                                                render={({ field: { onChange, value } }) => (
                                                    <Autocomplete
                                                        onChange={(event, item) => {
                                                            onChange(item);
                                                        }}
                                                        value={value}
                                                        disablePortal
                                                        options={paymentMethods}
                                                        renderInput={(params) => (
                                                            <TextField
                                                                {...params}
                                                                label="Payment Method"
                                                                error={errors?.payment_method?.id?.message || ""}
                                                                helperText={errors?.payment_method?.id?.message || ""}
                                                            />
                                                        )}
                                                    />
                                                )}
                                            />

                                            {watch("payment_method")?.id == 'Credit' && (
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

                                            <Controller
                                                name="delivery_status"
                                                defaultValue=""
                                                control={control}
                                                render={({ field: { onChange, value } }) => (
                                                    <Autocomplete
                                                        onChange={(event, item) => {
                                                            onChange(item);
                                                        }}
                                                        value={value}
                                                        disablePortal
                                                        options={[
                                                            {
                                                                id: "Pending",
                                                                label: "Pending"
                                                            },
                                                            {
                                                                id: "Dispatched",
                                                                label: "Dispatched"
                                                            },
                                                            {
                                                                id: "Delivered",
                                                                label: "Delivered"
                                                            },
                                                            {
                                                                id: "Cancelled",
                                                                label: "Cancelled"
                                                            },
                                                        ]}
                                                        renderInput={(params) => (
                                                            <TextField
                                                                {...params}
                                                                label="Delivery Status"
                                                                error={errors?.delivery_status?.id?.message || ""}
                                                                helperText={errors?.delivery_status?.id?.message || ""}
                                                            />
                                                        )}
                                                    />
                                                )}
                                            />

                                            <Controller
                                                name="payable_amount"
                                                defaultValue=""
                                                control={control}
                                                render={({ field }) => (
                                                    <TextField
                                                        {...field}
                                                        label="Payable Amount"
                                                        type="number"
                                                        variant="outlined"
                                                        error={errors?.payable_amount?.message || ""}
                                                        helperText={errors?.payable_amount?.message || ""}
                                                    />
                                                )}
                                            />

                                            <Controller
                                                name="remark"
                                                defaultValue=""
                                                control={control}
                                                render={({ field }) => (
                                                    <TextField
                                                        {...field}
                                                        label="Sell Note (Optional)"
                                                        type="text"
                                                        variant="outlined"
                                                        error={errors?.remark || ""}
                                                        helperText={errors?.remark?.message || ""}
                                                    />
                                                )}
                                            />

                                            {watch("payment_method")?.id == 'Cheque' && (
                                                <Controller
                                                    name="cheque_date"
                                                    control={control}
                                                    defaultValue={""}
                                                    render={({ field }) => (
                                                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                                                            <DemoContainer components={["DatePicker", "DatePicker"]}>
                                                                <DatePicker
                                                                    className="w-full"
                                                                    {...field}
                                                                    format="DD-MM-YYYY"
                                                                    label="Cheque Date"
                                                                    minDate={dayjs()}
                                                                    slotProps={{
                                                                        textField: {
                                                                            helperText: errors?.cheque_date?.message || "",
                                                                            error: errors?.cheque_date?.message || "",
                                                                        },
                                                                    }}
                                                                />
                                                            </DemoContainer>
                                                        </LocalizationProvider>
                                                    )}
                                                />
                                            )}
                                        </React.Fragment>
                                    )}
                                </div>
                                {watch("payment_method")?.id == 'Cheque' && !cheque && (
                                    <div className="mt-10">
                                        <Box
                                            sx={{
                                                backgroundColor: (theme) => theme.palette.mode === "light"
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
                                    <div>
                                        <img
                                            alt=""
                                            src={cheque && URL.createObjectURL(cheque)}
                                            className="w-[400px] h-[250px] mt-10"
                                        />
                                        <Button onClick={() => setCheque(null)}>Remove</Button>
                                    </div>
                                )}
                                <div className="mt-10">
                                    <Button
                                        className="whitespace-nowrap mx-4"
                                        variant={errors?.products?.message ? "outlined" : "contained"}
                                        color={errors?.products?.message ? "error" : "secondary"}
                                        onClick={() => setShowModal(true)}
                                    >
                                        + Add Products
                                    </Button>
                                    {errors?.products?.message && (<Typography className="mt-5 text-red-600 text-sm"> {errors?.products?.message} </Typography>)}
                                </div>

                                {products?.length > 0 && (
                                    <Products
                                        products={products}
                                        errors={errors}
                                        setProducts={setProducts}
                                        control={control}
                                        setValue={setValue}
                                        requested_sell_id={requested_sell_id}
                                    />
                                )}

                                {watch("total") > 0 && (
                                    <div className="mt-20 mx-4">
                                        <Typography className="text-lg mb-10 font-medium">Invoice Details</Typography>
                                        <table className="w-full">
                                            <thead style={{ background: 'aliceblue' }}>
                                                <tr>
                                                    <th className="p-10 border"><Typography className="font-medium">Sell Total</Typography></th>
                                                    <th className="p-10 border"><Typography className="font-medium">Paid Amount</Typography></th>
                                                    <th className="p-10 border"><Typography className="font-medium">Due Amount</Typography></th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td className="p-[10px] border" align="center">
                                                        <Typography>{user?.data?.selected_store?.currency_data?.symbol} {watch("total")}</Typography>
                                                    </td>
                                                    <td className="p-[10px] border" align="center">
                                                        <Typography>{user?.data?.selected_store?.currency_data?.symbol} {watch("payable_amount") || 0}</Typography>
                                                    </td>
                                                    <td className="p-[10px] border" align="center">
                                                        <Typography>
                                                            {user?.data?.selected_store?.currency_data?.symbol}
                                                            {(parseInt(watch("total")) || 0) - (parseInt(watch("payable_amount")) || 0)}
                                                        </Typography>
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </div>
                        )
                    }
                />
            </form>

            {showModal && (
                <ProductModal
                    user={user}
                    show={showModal}
                    setShow={setShowModal}
                    clearPrevErrors={clearErrors}
                    setPrevValue={setValue}
                    products={products}
                    setProducts={setProducts}
                    productOptions={productOptions}
                    allProducts={allProducts}
                    productsLoading={productsLoading}
                    searchProductFromBarcode={searchProductFromBarcode}
                />
            )}
        </React.Fragment>
    )
}

export default AccountingSell