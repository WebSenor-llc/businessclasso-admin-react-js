import FuseLoading from "@fuse/core/FuseLoading"
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound"
import FusePageCarded from "@fuse/core/FusePageCarded"
import { Autocomplete, Button, TextField, TextareaAutosize, Typography } from "@mui/material"
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers"
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs"
import { DemoContainer } from "@mui/x-date-pickers/internals/demo"
import { showMessage } from "app/store/fuse/messageSlice"
import store from "app/store/index"
import dayjs from "dayjs"
import React, { useEffect, useState } from "react"
import { Controller, useForm } from "react-hook-form"
import { useNavigate, useParams } from "react-router-dom"
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal"
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader"
import apiService from "src/app/services/apiService/apiService"
import ProductFields from "./ProductFields"

const defaultValues = {
    payment_method: { id: "", label: "" },
    dynamicFields: [
        {
            product_id: { id: "", label: "" },
            price: '',
            quantity: '',
            amount: '',
            return_qty: '',
        }
    ],
    total: 0,
    sale_type: { id: "Overall", label: "Overall" },
}

const return_types = [
    { id: "Overall", label: "Overall" },
    { id: "Partially", label: "Partially" },
]

function SaleReturnForm() {
    const { id } = useParams()
    const navigate = useNavigate()
    const { user } = store.getState()
    const [loading, setLoading] = useState(false)
    const [noDataFound, setNoDataFound] = useState(false)
    const [saleData, setSaleData] = useState(null)
    const [data, setData] = useState(null)
    const [confirmModal, setConfirmModal] = useState(false)
    const {
        handleSubmit, control, watch, setValue,
        getValues, setError, clearErrors, formState: { errors }
    } = useForm({
        mode: "onChange",
        defaultValues,
    })

    const getSaleDetails = () => {
        setLoading(true)
        apiService.getSaleById(id).then(res => {
            if (res?.code == 200) {
                if (!res?.data) {
                    setNoDataFound(true)
                }

                const tempProducts = []
                let total = 0
                res?.data?.saleitem?.map(item => {
                    const obj = {
                        product_id: { id: item?.product?.id || "", label: item?.product?.name || "" },
                        price: item?.per_product_price,
                        quantity: item?.qty,
                        amount: parseInt(item?.per_product_price) * parseInt(item?.qty),
                        purchase_item_id: item?.purchase_item_id,
                        sale_item_id: item?.id,
                        store_id: item?.store_id
                    }
                    tempProducts.push(obj)
                    total += parseInt(item?.per_product_price) * parseInt(item?.qty)
                })
                setValue("invoice_no", res?.data?.invoice_no)
                setValue("dynamicFields", tempProducts)
                setValue("total", total)
                setSaleData(res?.data)
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    useEffect(() => {
        getSaleDetails()
    }, [])

    const onSubmit = (data) => {
        if (data?.sale_type?.id == 'Partially') {
            data?.dynamicFields?.map((item, index) => {
                const { quantity, return_qty } = item
                if (return_qty == '' || return_qty == 0) {
                    setError(`dynamicFields[${index}].return_qty`, { message: "Return quantity is required." })
                } else if (return_qty < 1) {
                    setError(`dynamicFields[${index}].return_qty`, { message: 'Return quantity should not less than 1.' })
                } else if (parseInt(return_qty) > parseInt(quantity)) {
                    setError(`dynamicFields[${index}].return_qty`, { message: 'Return quantity should not greater than quantity.' })
                } else {
                    clearErrors()
                    setConfirmModal(true)
                    setData(data)
                }
            })
        } else {
            setConfirmModal(true)
            setData(data)
        }
    }

    const handleReturnSale = () => {
        setConfirmModal(false)
        setLoading(true)
        const _form = new FormData()
        _form.append("sale_id", id)
        _form.append("return_date", dayjs(data?.return_date).format("YYYY-MM-DD"))
        _form.append("payment_status", saleData?.payment_status)
        _form.append("overallreturn", data?.sale_type?.id == 'Overall' ? 1 : 0)
        _form.append("invoice_no", saleData?.invoice_no)
        _form.append('remark', data?.remark)
        _form.append('store_id', user?.data?.selected_store?.id)
        if (data?.sale_type?.id != 'Overall') {
            data?.dynamicFields?.map((item, index) => {
                if (item?.return_qty > 0) {
                    _form.append(`product[${index}][product_id]`, item?.product_id?.id)
                    _form.append(`product[${index}][per_product_price]`, item?.price)
                    _form.append(`product[${index}][qty]`, item?.return_qty)
                    _form.append(`product[${index}][purchase_item_id]`, item?.purchase_item_id)
                    _form.append(`product[${index}][sale_item_id]`, item?.sale_item_id)
                    _form.append(`product[${index}][store_id]`, item?.store_id)
                }
            })
        }

        apiService.saleReturn(_form).then(res => {
            if (res?.code == 200) {
                navigate("/apps/sale-return/list")
                store.dispatch(showMessage({ message: res?.message, variant: "success" }))
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    return noDataFound ?
        <FuseNoDataFound title={"Data"} />
        : (
            <React.Fragment>
                <CommonActionModal
                    open={confirmModal}
                    handleClose={() => setConfirmModal(false)}
                    title="Sell Return"
                    content={
                        <Typography className="font-semibold">
                            Are you sure you want to return this sale?
                        </Typography>
                    }
                    actions={
                        <>
                            <Button onClick={() => setConfirmModal(false)}>
                                Cancel
                            </Button>
                            <Button
                                variant="contained"
                                color="secondary"
                                autoFocus
                                onClick={handleReturnSale}
                            >
                                Yes
                            </Button>
                        </>
                    }
                />

                <form onSubmit={handleSubmit(onSubmit)}>
                    <FusePageCarded
                        header={
                            <CommonFormHeader
                                navigateBack={() => navigate(-1)}
                                title={"Sell Return"}
                                loading={loading}
                                hidePreText={true}
                            />
                        }
                        content={
                            loading ? (
                                <FuseLoading />
                            ) : (
                                <div className="p-16 sm:p-24">
                                    <div className="grid lg:grid-cols-3 gap-10">
                                        <Controller
                                            name="sale_type"
                                            defaultValue=""
                                            control={control}
                                            render={({ field: { onChange, value } }) => (
                                                <Autocomplete
                                                    options={return_types}
                                                    onChange={(event, item) => {
                                                        onChange(item);
                                                        setValue("sale_type", item)
                                                    }}
                                                    value={value}
                                                    renderInput={(params) => (
                                                        <TextField
                                                            {...params}
                                                            label="Sell Return Type"
                                                            error={errors?.sale_type?.id || ""}
                                                            helperText={errors?.sale_type?.id?.message || ""}
                                                        />
                                                    )}
                                                />
                                            )}
                                        />

                                        <Controller
                                            name="return_date"
                                            control={control}
                                            defaultValue={dayjs()}
                                            render={({ field }) => (
                                                <LocalizationProvider dateAdapter={AdapterDayjs}>
                                                    <DemoContainer components={["DatePicker", "DatePicker"]}>
                                                        <DatePicker
                                                            {...field}
                                                            className="w-full"
                                                            disableFuture
                                                            format="DD-MM-YYYY"
                                                            label="Return Date"
                                                            slotProps={{
                                                                textField: {
                                                                    helperText: errors?.return_date?.message || "",
                                                                    error: errors?.return_date?.message || "",
                                                                },
                                                            }}
                                                        />
                                                    </DemoContainer>
                                                </LocalizationProvider>
                                            )}
                                        />

                                        <Controller
                                            name="remark"
                                            control={control}
                                            defaultValue=""
                                            render={({ field }) => (
                                                <TextField
                                                    {...field}
                                                    fullWidth
                                                    multiline
                                                    label="Sell Return Note"
                                                    InputProps={{
                                                        inputComponent: TextareaAutosize,
                                                        rows: 4
                                                    }}
                                                />
                                            )}
                                        />
                                    </div>

                                    <Typography className="mx-4 mt-10 font-medium text-lg">
                                        Sold Items
                                    </Typography>

                                    <ProductFields
                                        control={control}
                                        errors={errors}
                                        setValue={setValue}
                                        getValues={getValues}
                                        productOptions={[]}
                                        watch={watch}
                                    />
                                </div>
                            )
                        }
                    />
                </form>
            </React.Fragment>
        )
}

export default SaleReturnForm