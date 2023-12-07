import { yupResolver } from "@hookform/resolvers/yup"
import React, { useEffect, useState } from "react"
import { Controller, useForm } from "react-hook-form"
import { useNavigate, useParams } from "react-router-dom"
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound"
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal"
import { Autocomplete, Button, TextField, TextareaAutosize, Typography } from "@mui/material"
import FusePageCarded from "@fuse/core/FusePageCarded"
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader"
import FuseLoading from "@fuse/core/FuseLoading"
import apiService from "src/app/services/apiService/apiService"
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers"
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs"
import dayjs from "dayjs"
import { DemoContainer } from "@mui/x-date-pickers/internals/demo"
import ProductFields from "./ProductFields"
import store from "app/store/index"
import { showMessage } from "app/store/fuse/messageSlice"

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
    purchase_type: { id: "Overall", label: "Overall" },
}

const return_types = [
    { id: "Overall", label: "Overall" },
    { id: "Partially", label: "Partially" },
]

function PurchaseReturnForm() {
    const { id } = useParams()
    const navigate = useNavigate()
    const { user } = store.getState()
    const [loading, setLoading] = useState(false)
    const [noDataFound, setNoDataFound] = useState(false)
    const [purchaseData, setPurchaseData] = useState(null)
    const [data, setData] = useState(null)
    const [confirmModal, setConfirmModal] = useState(false)
    const {
        handleSubmit, control, watch, setValue,
        getValues, clearErrors, setError, formState: { errors }
    } = useForm({ mode: "onChange", defaultValues, })

    const getPurchaseDetails = () => {
        setLoading(true)
        apiService.getPuchaseById(id).then(res => {
            if (res?.status == 200) {
                if (!res?.data) {
                    setNoDataFound(true)
                }
                const tempProduct = []
                let total = 0
                res?.data?.purchaseitem?.map(item => {
                    const obj = {
                        product_id: { id: item?.product?.id || '', label: item?.product?.name || "" },
                        price: item?.per_product_price,
                        quantity: item?.qty,
                        amount: parseInt(item?.per_product_price) * parseInt(item?.qty),
                        purchase_item_id: item?.id,
                        store_id: item?.store_id
                    }
                    tempProduct.push(obj)
                    total += parseInt(item?.per_product_price) * parseInt(item?.qty)
                })
                setValue("dynamicFields", tempProduct)
                setValue("total", total)
                setPurchaseData(res?.data)
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    useEffect(() => {
        if (!user?.data?.selected_store?.kyc_status) {
            navigate('/')
        }
        getPurchaseDetails()
    }, [])

    const onSubmit = (data) => {
        if (data?.purchase_type.id == 'Partially') {
            data?.dynamicFields?.map((item, index) => {
                const { quantity, return_qty } = item
                if (return_qty == '' || return_qty == 0) {
                    setError(`dynamicFields[${index}].return_qty`, { message: "Return quantity is required." })
                } else if (return_qty < 1) {
                    setError(`dynamicFields[${index}].return_qty`, { message: 'Return quantity should not less than 1.' })
                } else if (return_qty > quantity) {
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

    const handleReturnPurchase = () => {
        setConfirmModal(false)
        setLoading(true)
        const _form = new FormData()
        _form.append("purchase_id", id)
        _form.append("invoice_no", purchaseData?.invoice_no)
        _form.append('return_date', dayjs(data?.return_date).format("DD-MM-YYYY"))
        _form.append("payment_status", purchaseData?.payment_status)
        _form.append("overallreturn", data?.purchase_type?.id == 'Overall' ? 1 : 0)
        _form.append('remark', data?.remark)
        _form.append('store_id', user?.data?.selected_store?.id)
        if (data?.purchase_type?.id == 'Overall') {
            _form.append('total_return', data?.total)
        }
        if (data?.purchase_type?.id !== "Overall") {
            data?.dynamicFields?.map((item, index) => {
                if (item?.return_qty > 0) {
                    _form.append(`product[${index}][product_id]`, item?.product_id?.id)
                    _form.append(`product[${index}][per_product_price]`, item?.price)
                    _form.append(`product[${index}][qty]`, item?.return_qty)
                    _form.append(`product[${index}][purchase_item_id]`, item?.purchase_item_id)
                    _form.append(`product[${index}][store_id]`, item?.store_id)
                }
            })
        }
        apiService.purchaseReturn(_form).then(res => {
            if (res?.code == 200) {
                navigate("/apps/purchase-return/list")
                store.dispatch(showMessage({ message: res?.message, variant: "success" }))
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    return noDataFound ? (
        <FuseNoDataFound title={"Data"} />
    ) : (
        <React.Fragment>
            <CommonActionModal
                open={confirmModal}
                handleClose={() => setConfirmModal(false)}
                title="Purchase Return"
                content={
                    <Typography className="font-semibold">
                        Are you sure you want to return this purchase?
                    </Typography>
                }
                actions={
                    <>
                        <Button autoFocus variant="contained" onClick={() => setConfirmModal(false)}>
                            Cancel
                        </Button>
                        <Button
                            variant="contained"
                            color="secondary"
                            autoFocus
                            onClick={handleReturnPurchase}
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
                            title={"Purchae Return"}
                            loading={loading}
                            hidePreText={true}
                        />
                    }
                    content={
                        loading ? (
                            <FuseLoading />
                        ) : (
                            <div className="p-16 sm:p-24 min-h-[80vh]">
                                <div className="grid lg:grid-cols-3 gap-20">
                                    <Controller
                                        name="purchase_type"
                                        defaultValue=""
                                        control={control}
                                        render={({ field: { onChange, value } }) => (
                                            <Autocomplete
                                                options={return_types}
                                                onChange={(event, item) => {
                                                    onChange(item);
                                                    setValue("purchase_type", item)
                                                }}
                                                value={value}
                                                renderInput={(params) => (
                                                    <TextField
                                                        {...params}
                                                        label="Purchase Return Type"
                                                        error={errors?.purchase_type?.id || ""}
                                                        helperText={errors?.purchase_type?.id?.message || ""}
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
                                                        className="w-full"
                                                        {...field}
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
                                                label="Purchase Return Note"
                                                InputProps={{
                                                    inputComponent: TextareaAutosize,
                                                    rows: 4
                                                }}
                                            />
                                        )}
                                    />
                                </div>

                                <Typography className="mx-4 mt-10 font-medium text-lg">
                                    Purchased Items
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

export default PurchaseReturnForm