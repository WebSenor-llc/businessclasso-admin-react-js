import FuseLoading from "@fuse/core/FuseLoading"
import FusePageCarded from "@fuse/core/FusePageCarded"
import { yupResolver } from "@hookform/resolvers/yup"
import React, { useEffect, useState } from "react"
import { useForm, Controller } from "react-hook-form"
import { useNavigate, useLocation } from "react-router-dom"
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader"
import { schema } from "./schema"
import { TextField, Autocomplete, Button, Typography } from "@mui/material"
import store from "app/store/index"
import ProductModal from "./ProductModal"
import Products from "./Products"
import apiService from "src/app/services/apiService/apiService"
import { showMessage } from "app/store/fuse/messageSlice"

const defaultValues = {
    customer: { id: '', label: '' },
    sale_total: 0,
    payable_amount: 0,
    products: []
}

function NewQuickSaleForm() {
    const navigate = useNavigate()
    const { user } = store.getState()
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(false)
    const [customers, setCustomers] = useState([])
    const [page, setPage] = useState(1)
    const [totalPage, setTotalPage] = useState(1)
    const [customerLoading, setCustomerLoading] = useState(false)
    const [showModal, setShowModal] = useState(false)
    const { handleSubmit, control, watch, setValue, clearErrors, formState: { errors } } =
        useForm({ defaultValues, mode: 'onChange', resolver: yupResolver(schema) })

    function fetCustomers() {
        setCustomerLoading(true)
        apiService.getDropdownDataWithPagination(`supplier?type=Customer&page=${page}`).then(res => {
            if (res?.code == 200) {
                setTotalPage(res?.data?.total)
                const temp = [...customers]
                res?.data?.data?.map(item => {
                    temp.push({ id: item?.id, label: item?.name, phone: item?.phone, address: item?.address })
                })
                setCustomers(temp)
            }
        }).catch(error => console.log(error)).finally(() => setCustomerLoading(false))
    }

    const loadMoreOptions = (event) => {
        const listboxNode = event.currentTarget;
        if (listboxNode.scrollTop + listboxNode.clientHeight === listboxNode.scrollHeight) {
            if (page < totalPage) {
                setPage(page + 1)
            }
        }
    }

    useEffect(() => {
        fetCustomers()
    }, [page])

    function onSubmit(data) {
        setLoading(true)
        const _payload = new FormData()
        _payload.append("store_id", user?.data?.selected_store_id)
        _payload.append("sale_total", data?.sale_total)
        _payload.append("payable_amount", data?.payable_amount || 0)
        _payload.append("payment_method", "Cash")
        if (data?.customer?.id) {
            _payload.append("customer_id", data?.customer?.id)
        } else {
            _payload.append("customer_name", data?.customer?.label)
        }
        if (data?.phone) {
            _payload.append("phone", data?.phone)
        }
        if (data?.address) {
            _payload.append("address", data?.address)
        }
        if (data?.payable_amount == data?.sale_total) {
            _payload.append("payment_status", "Paid")
        } else if (!data?.payable_amount) {
            _payload.append("payment_status", "Unpaid")
        } else {
            _payload.append("payment_status", "Partially")
        }
        products?.map((item, index) => {
            _payload.append(`product[${index}][product_name]`, item?.product_name)
            _payload.append(`product[${index}][qty]`, item?.qty)
            _payload.append(`product[${index}][price]`, item?.price)
        })
        apiService.createQuickSale(_payload).then(res => {
            if (res?.code == 200) {
                navigate("/apps/quick-sale/list")
                store.dispatch(showMessage({ message: res?.message, variant: 'success' }))
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    return (
        <React.Fragment>
            <form onSubmit={handleSubmit(onSubmit)}>
                <FusePageCarded
                    header={
                        <CommonFormHeader
                            navigateBack={() => navigate(-1)}
                            loading={loading}
                            title={"Quick Sell"}
                        />
                    }
                    content={
                        loading ? (
                            <FuseLoading />
                        ) : (
                            <div className="p-16 sm:p-24 min-h-[60vh]">
                                <div className="grid lg:grid-cols-3 gap-20 mt-10">
                                    <Controller
                                        name="customer"
                                        defaultValue=""
                                        control={control}
                                        render={({ field: { onChange, value } }) => (
                                            <Autocomplete
                                                ListboxProps={{
                                                    onScroll: (event) => loadMoreOptions(event),
                                                    style: {
                                                        maxHeight: 200,
                                                        overflowY: 'auto'
                                                    }
                                                }}
                                                loading={customerLoading}
                                                onChange={(event, item) => {
                                                    if (item) {
                                                        onChange(item)
                                                        setValue("phone", item?.phone)
                                                        setValue("address", item?.address)
                                                    } else {
                                                        setValue("customer", { id: '', label: '' })
                                                    }
                                                }}
                                                onInputChange={(event, value) => {
                                                    setValue("customer", { id: '', label: value })
                                                }}
                                                value={value}
                                                disablePortal
                                                freeSolo
                                                options={customers}
                                                renderInput={(params) => (
                                                    <TextField
                                                        {...params}
                                                        label="Select Customer"
                                                        error={errors?.customer?.label?.message || ""}
                                                        helperText={errors?.customer?.label?.message || ""}
                                                    />
                                                )}
                                            />
                                        )}
                                    />

                                    <Controller
                                        name="phone"
                                        defaultValue=""
                                        control={control}
                                        render={({ field }) => (
                                            <TextField
                                                {...field}
                                                type="number"
                                                label="Customer Mobile Number (Optional)"
                                                error={errors?.phone?.message || ""}
                                                helperText={errors?.phone?.message || ""}
                                            />
                                        )}
                                    />

                                    <Controller
                                        name="address"
                                        defaultValue=""
                                        control={control}
                                        render={({ field }) => (
                                            <TextField
                                                {...field}
                                                type="text"
                                                label="Customer Address (Optional)"
                                                error={errors?.address?.message || ""}
                                                helperText={errors?.address?.message || ""}
                                            />
                                        )}
                                    />

                                    {products?.length > 0 && (
                                        <Controller
                                            name="payable_amount"
                                            defaultValue=""
                                            control={control}
                                            render={({ field }) => (
                                                <TextField
                                                    {...field}
                                                    type="number"
                                                    label="Payable Amount"
                                                    error={errors?.payable_amount?.message || ""}
                                                    helperText={errors?.payable_amount?.message || ""}
                                                />
                                            )}
                                        />
                                    )}
                                </div>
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
                                    />
                                )}

                                {watch("sale_total") > 0 && (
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
                                                        <Typography>{user?.data?.selected_store?.currency_data?.symbol} {watch("sale_total")}</Typography>
                                                    </td>
                                                    <td className="p-[10px] border" align="center">
                                                        <Typography>{user?.data?.selected_store?.currency_data?.symbol} {watch("payable_amount") || 0}</Typography>
                                                    </td>
                                                    <td className="p-[10px] border" align="center">
                                                        <Typography>
                                                            {user?.data?.selected_store?.currency_data?.symbol}
                                                            {(parseInt(watch("sale_total")) || 0) - (parseInt(watch("payable_amount")) || 0)}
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
                    show={showModal}
                    setShow={setShowModal}
                    products={products}
                    setProducts={setProducts}
                    setPrevValue={setValue}
                    clearPrevErrors={clearErrors}
                />
            )}
        </React.Fragment>
    )
}

export default NewQuickSaleForm