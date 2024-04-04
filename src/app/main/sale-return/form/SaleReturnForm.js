import FuseLoading from "@fuse/core/FuseLoading"
import FuseNoDataFound from "@fuse/core/FuseNoDataFound/FuseNoDataFound"
import FusePageCarded from "@fuse/core/FusePageCarded"
import React, { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import CommonFormHeader from "src/app/common/common-form-header/CommonFormHeader"
import apiService from "src/app/services/apiService/apiService"
import { Autocomplete, Button, TextField, Typography, FormControl, FormControlLabel, FormLabel, Radio, RadioGroup } from "@mui/material"
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs"
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers"
import { DemoContainer } from "@mui/x-date-pickers/internals/demo"
import dayjs from "dayjs"
import store from "app/store/index"
import { showMessage } from "app/store/fuse/messageSlice"
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal"
import Products from "./Products"
import { useTranslation } from "react-i18next"

const return_types = [{ id: "Overall", label: "Overall" }, { id: "Partially", label: "Partially" }]

function SaleReturnForm() {
    const { t } = useTranslation("manage-sale")
    const { id } = useParams()
    const navigate = useNavigate()
    const { user } = store.getState()
    const [loading, setLoading] = useState(false)
    const [products, setProducts] = useState([])
    const [saleData, setSaleData] = useState(null)
    const [errors, setErrors] = useState(null)
    const [confirmModal, setConfirmModal] = useState(false)
    const [isSameState, setIsSameState] = useState(false)
    const [form, setForm] = useState({
        return_date: '',
        ledger_type: 'Cash',
        return_type: { id: '', label: '' },
    })

    const getSaleDetails = () => {
        setLoading(true)
        apiService.getSaleById(id).then(res => {
            if (res?.code == 200) {
                if (res?.data?.supply_state == user?.data?.selected_store?.state) {
                    setIsSameState(true)
                }
                const productsArr = res?.data?.saleitem
                const tempProducts = []
                let total = 0
                productsArr?.map(item => {
                    if (item?.qty > 0 && item?.item_type != "Service") {
                        const obj = {
                            product_id: { id: item?.product?.id || "", label: item?.product?.name || "" },
                            price: item?.per_product_price,
                            quantity: item?.qty,
                            return_qty: item?.qty,
                            amount: parseFloat(item?.per_product_price) * parseFloat(item?.qty),
                            purchase_item_id: item?.purchase_item_id,
                            sale_item_id: item?.id,
                            store_id: item?.store_id,
                            tax: item?.tax || 0,
                            tax_type: item?.tax_type,
                            tax_value: item?.tax_value || 0,
                            selling_price: item?.product?.selling_price,
                            common_identifier: item?.common_identifier
                        }
                        tempProducts.push(obj)
                        total += parseFloat(item?.per_product_price) * parseFloat(item?.qty)
                    }
                })
                if (tempProducts?.length == 1 && tempProducts?.[0]?.quantity == 1) {
                    setForm({ ...form, return_type: { id: 'Overall', label: "Overall" } })
                }
                setProducts(tempProducts)
                setSaleData(res?.data)
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    useEffect(() => {
        getSaleDetails()
    }, [])

    function handleChange(name, value) {
        setForm({ ...form, [name]: value })
        const newErrors = { ...errors }
        delete newErrors?.[name]
        setErrors(newErrors)
    }

    function isFormValid() {
        const newErrors = { ...errors }
        if (form?.return_type?.id == "") {
            newErrors.return_type = "Please select sell return type."
        }
        if (form?.return_date == "") {
            newErrors.return_date = "Please enter return date."
        }
        setErrors(newErrors)
        if (!form?.return_date || !form?.return_type?.id) {
            return false
        } else {
            return true
        }
    }

    function onSubmit() {
        if (isFormValid()) {
            setConfirmModal(true)
        }
    }

    function handleReturnSale() {
        setLoading(true)
        const _form = new FormData()
        _form.append("sale_id", id)
        _form.append("return_date", dayjs(form?.return_date).format("YYYY-MM-DD"))
        _form.append("payment_status", saleData?.payment_status)
        _form.append("invoice_no", saleData?.invoice_no)
        _form.append('store_id', user?.data?.selected_store?.id)

        if (saleData?.sale_paid > 0) {
            _form.append('ledger_type', form?.ledger_type)
        }

        const is_overall = products?.every(item => item?.quantity == item?.return_qty)

        if (saleData?.saleitem?.length == products?.length && is_overall) {
            _form.append("overallreturn", 1)
        } else {
            _form.append("overallreturn", 0)
        }
        if (form?.remark) {
            _form.append('remark', form?.remark)
        }

        products?.forEach((product, index) => {
            _form.append(`product[${index}][product_id]`, product?.product_id?.id)
            _form.append(`product[${index}][per_product_price]`, product?.price)
            _form.append(`product[${index}][qty]`, product?.return_qty)
            _form.append(`product[${index}][purchase_item_id]`, product?.purchase_item_id)
            _form.append(`product[${index}][sale_item_id]`, product?.sale_item_id)
            _form.append(`product[${index}][store_id]`, product?.store_id)
            _form.append(`product[${index}][selling_price]`, product?.selling_price)
        })
        apiService.saleReturn(_form).then(res => {
            if (res?.code == 200) {
                setConfirmModal(false)
                navigate("/apps/sale-return/list")
                store.dispatch(showMessage({ message: res?.message, variant: "success" }))
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    return (
        <React.Fragment>
            <CommonActionModal
                open={confirmModal}
                handleClose={() => setConfirmModal(false)}
                title={t("SELLRETURN")}
                content={
                    <Typography className="font-semibold">
                        {t("SELLRETURNMSG")}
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
                            disabled={Boolean(loading)}
                            onClick={handleReturnSale}
                        >
                            {loading ? t("PLEASEWAIT") : t("YES")}
                        </Button>
                    </>
                }
            />

            <FusePageCarded
                header={
                    <CommonFormHeader
                        navigateBack={() => navigate(-1)}
                        title={t("SELLRETURN")}
                        hidePreText={true}
                        handleSubmit={onSubmit}
                        disabled={Boolean(loading) || products?.length < 1}
                    />
                }
                content={
                    loading ? (
                        <FuseLoading />
                    ) : (
                        <div className="p-16 sm:p-24 min-h-[80vh]">
                            <div className="grid lg:grid-cols-3 gap-10">
                                <Autocomplete
                                    className="mt-8"
                                    options={return_types}
                                    value={form?.return_type}
                                    readOnly={products?.length == 1 && products?.[0]?.quantity == 1}
                                    onChange={(event, value) => handleChange("return_type", value)}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            label={t("SELLRETURNTYPE")}
                                            error={errors?.return_type || ""}
                                            helperText={errors?.return_type || ""}
                                        />
                                    )}
                                />

                                <LocalizationProvider dateAdapter={AdapterDayjs}>
                                    <DemoContainer components={["DatePicker", "DatePicker"]}>
                                        <DatePicker
                                            disableFuture
                                            className="w-full"
                                            format="DD-MM-YYYY"
                                            label={t("RETURNDATE")}
                                            minDate={dayjs(saleData?.created_at)}
                                            onChange={date => handleChange("return_date", date)}
                                            slotProps={{
                                                textField: {
                                                    helperText: errors?.return_date || "",
                                                    error: errors?.return_date || "",
                                                },
                                            }}
                                        />
                                    </DemoContainer>
                                </LocalizationProvider>

                                <TextField
                                    fullWidth
                                    name="remark"
                                    className="mt-8"
                                    label={t("SELLRETURNNOTE")}
                                    onChange={(ev) => handleChange("remark", ev?.target?.value)}
                                />
                            </div>

                            {saleData?.sale_paid > 0 && (
                                <div className="mt-20">
                                    <FormControl>
                                        <FormLabel component="legend">
                                            {t("SELECTLEDGERTYPE")}
                                        </FormLabel>
                                        <RadioGroup
                                            row
                                            aria-labelledby="demo-row-radio-buttons-group-label"
                                            name="row-radio-buttons-group"
                                            value={form?.ledger_type}
                                            onChange={(e) => setForm({ ...form, ledger_type: e.target.value })}
                                        >
                                            <FormControlLabel
                                                value={"Cash"}
                                                label={"Cash"}
                                                control={<Radio />}
                                            />
                                            <FormControlLabel
                                                value={"Bank"}
                                                label={"Bank"}
                                                control={<Radio />}
                                            />
                                        </RadioGroup>
                                    </FormControl>
                                </div>
                            )}

                            <Typography className="mx-4 mt-10 font-medium text-xl">
                                {t("SOLDITEMS")}
                            </Typography>

                            {products?.length > 0 ? (
                                <Products
                                    t={t}
                                    user={user}
                                    form={form}
                                    products={products}
                                    setProducts={setProducts}
                                    isSameState={isSameState}
                                />
                            ) : (
                                <FuseNoDataFound />
                            )}
                        </div>
                    )
                }
            />
        </React.Fragment>
    )
}

export default SaleReturnForm