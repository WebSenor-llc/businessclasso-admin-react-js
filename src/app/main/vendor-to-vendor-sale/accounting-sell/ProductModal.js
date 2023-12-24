import { yupResolver } from "@hookform/resolvers/yup";
import { Dialog, DialogContent, Autocomplete, AppBar, Toolbar, Typography, DialogActions, TextField, FormControl, FormControlLabel, Radio, RadioGroup, Button, Slide } from "@mui/material"
import { showMessage } from "app/store/fuse/messageSlice";
import store from "app/store/index";
import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import FuseCreateButton from "src/app/common/common-create-button/FuseCreateButton";
import DropdownPagination from "src/app/common/dropdown-pagination/DropdownPagination";
import apiService from "src/app/services/apiService/apiService";
import * as yup from "yup"

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

const schema = yup.object().shape({
    product_id: yup.object({
        id: yup.string().required("Product name is required."),
        label: yup.string().required("Product name is required.")
    }),
    quantity: yup.number().required("Quantity is required.").typeError("Quantity is required.")
        .min(1, "Quantity can not be less than 1."),
    price: yup.number().required("Price is required.").typeError("Price is required.")
        .min(1, "Price can not be less than 1."),
})

const defaultValues = {
    product_id: { id: '', label: '' },
    tax: { id: '', label: '' },
    cashback_type: 'Fixed'
}

function ProductModal({
    show,
    setShow,
    products,
    setProducts,
    setPrevValue,
    clearPrevErrors,
    user,
    productOptions,
    productsLoading,
    searchProductFromBarcode,
    allProducts,
}) {
    const [barcodeUpdating, setBarcodeUpdating] = useState(false)
    const { handleSubmit, control, getValues, watch, setValue, formState: { errors } }
        = useForm({ mode: 'onChange', defaultValues, resolver: yupResolver(schema) })

    const handleUpdateBarcode = () => {
        setBarcodeUpdating(true)
        const payload = new FormData()
        payload.append("master_product_id", watch("product_id.product_master.id"))
        payload.append("barcode_no", watch("new_barcode_no"))
        apiService.updateBarcode(payload).then(res => {
            if (res?.code == 200) {
                setValue("barcode_no", watch("new_barcode_no"))
                store.dispatch(showMessage({ message: res?.message, variant: 'success' }))
            }
        }).catch(error => console.log(error)).finally(() => setBarcodeUpdating(false))
    }

    function handleSelectProduct(item) {
        setValue("stock", item?.stock || 0)
        setValue("price", item?.selling_price || "")
        setValue("purchase_item_id", item?.purchase_item_id)
        setValue("tax", { id: item?.tax || "0", label: item?.tax?.toString() || "0" })
        setValue("barcode_no", item?.barcode_no)
        setValue("fix_cashback_amount", item?.fix_cashback_amount)
    }

    function calculateAmount() {
        const parsedPrice = parseInt(getValues("price")) || 0
        const parsedQuantity = parseInt(getValues("quantity")) || 0
        const parsedTax = parseInt(getValues("tax")?.id) || 0
        const amount = isNaN(getValues("price")) || isNaN(getValues("quantity")) ? 0 : (parsedPrice * parsedQuantity) + ((parsedPrice * parsedQuantity * parsedTax) / 100)
        setValue("amount", amount)
    }

    function onSubmit(data) {
        const temp = [...products]
        const selectedProduct = allProducts?.find(item => item?.id == data?.product_id?.id)
        if (selectedProduct) {
            let totalAddedQuantity = 0;
            // Calculate the total quantity already added
            temp.forEach(p => {
                if (p?.product_id.id === data?.product_id?.id) {
                    totalAddedQuantity += p?.quantity;
                }
            });
            const remainingStock = selectedProduct.stock - totalAddedQuantity
            let remainingQuantity = data?.quantity;
            if (data?.quantity > remainingStock) {
                alert("Available Quantity is : " + remainingStock)
            } else {
                if (remainingQuantity > data?.stock) {
                    alert("Available Quantity is : " + data?.stock)
                } else {
                    selectedProduct?.purchase_item?.forEach(item => {
                        if (parseInt(item?.qty, 10) > 0) {
                            const existingProductIndex = temp.findIndex(p => p?.product_id?.id == data?.product_id?.id && p?.purchase_id == item?.id)
                            if (existingProductIndex !== -1) {
                                const availableQty = parseInt(item?.qty, 10) - temp?.[existingProductIndex]?.quantity;
                                if (availableQty > 0) {
                                    const addToCart = Math.min(remainingQuantity, availableQty);
                                    temp[existingProductIndex].quantity += addToCart;
                                    temp[existingProductIndex].amount += addToCart * data?.amount; // Update amount
                                    temp[existingProductIndex].purchase_item_id = item?.id
                                    remainingQuantity -= addToCart;
                                }
                            } else if (remainingQuantity > 0) {
                                const addToCart = Math.min(remainingQuantity, parseInt(item?.qty, 10))
                                temp.push({
                                    ...data,
                                    purchase_id: item?.id,
                                    quantity: addToCart,
                                    amount: addToCart * data?.amount, // Set amount based on quantity
                                    purchase_item_id: item?.id
                                })
                                remainingQuantity -= addToCart
                            }
                        }
                    })
                    let total = 0
                    setProducts(temp)
                    temp.map(item => {
                        total += parseInt(item?.amount)
                    })
                    setPrevValue("total", total)
                    setPrevValue("payable_amount", total)
                    setPrevValue("products", temp)
                    clearPrevErrors("products")
                    searchProductFromBarcode("")
                    setShow(false)
                }
            }
        }
    }

    return (
        <Dialog
            open={show}
            TransitionComponent={Transition}
            keepMounted
            onClose={() => setShow(false)}
            aria-describedby="alert-dialog-slide-description"
            PaperProps={{
                style: {
                    minWidth: '50%'
                }
            }}
        >
            <AppBar position="static" elevation={1}>
                <Toolbar className="flex w-full">
                    <Typography variant="subtitle1" color="inherit">
                        Add Products
                    </Typography>
                </Toolbar>
            </AppBar>
            <DialogContent>
                <form className="grid md:grid-cols-3 gap-10 py-10">
                    <div className="w-full">
                        <Controller
                            name={"product_id"}
                            defaultValue=""
                            control={control}
                            render={({ field: { onChange, value } }) => (
                                <Autocomplete
                                    loading={productsLoading}
                                    onChange={(event, item) => {
                                        onChange(item);
                                        handleSelectProduct(item)
                                    }}
                                    onInputChange={(event, newValue) => {
                                        searchProductFromBarcode(newValue)
                                    }}
                                    value={value}
                                    options={productOptions}
                                    filterOptions={(option) => option}
                                    noOptionsText="No Products Found."
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            label="Select Product"
                                            error={Boolean(errors?.product_id?.id)}
                                            helperText={errors?.product_id?.id?.message}
                                        />
                                    )}
                                />
                            )}
                        />
                        <FuseCreateButton title={"Add Purchase"} url={"/apps/manage-purchase/form"} />
                    </div>

                    <Controller
                        name={"price"}
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label="Price"
                                type="number"
                                variant="outlined"
                                onChange={(e) => {
                                    field.onChange(e);
                                    calculateAmount()
                                }}
                                error={Boolean(errors?.price)}
                                helperText={errors?.price?.message}
                            />
                        )}
                    />

                    <Controller
                        name={"tax"}
                        defaultValue=""
                        control={control}
                        render={({ field: { onChange, value } }) => (
                            <DropdownPagination
                                label={"Tax in %"}
                                onChange={(event, item) => {
                                    onChange(item);
                                    calculateAmount()
                                }}
                                value={value}
                                resource={`tax?store_id=${user?.data?.selected_store?.id}`}
                                errors={Boolean(errors?.tax)}
                                helperText={errors?.tax?.id?.message}
                            />
                        )}
                    />

                    <Controller
                        name={"quantity"}
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label="Quantity"
                                type="number"
                                variant="outlined"
                                onChange={(e) => {
                                    field.onChange(e);
                                    calculateAmount()
                                }}
                                error={Boolean(errors?.quantity)}
                                helperText={errors?.quantity?.message}
                            />
                        )}
                    />

                    <Controller
                        name={"amount"}
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label="Amount"
                                disabled
                                type="number"
                                variant="outlined"
                                error={Boolean(errors?.amount)}
                                helperText={errors?.amount?.message}
                            />
                        )}
                    />

                    {watch("barcode_no") ? (
                        <Controller
                            name={"barcode_no"}
                            defaultValue=""
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    label="Barcode Number"
                                    disabled
                                    type="number"
                                    variant="outlined"
                                    error={Boolean(errors?.barcode_no)}
                                    helperText={errors?.barcode_no?.message}
                                />
                            )}
                        />
                    ) : (
                        <div className="flex items-center gap-10">
                            <Controller
                                name={"new_barcode_no"}
                                defaultValue=""
                                control={control}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        label="Barcode Number"
                                        type="text"
                                        variant="outlined"
                                        onChange={(e) => {
                                            field.onChange(e)

                                        }}
                                        error={Boolean(errors?.new_barcode_no)}
                                        helperText={errors?.new_barcode_no?.message}
                                    />
                                )}
                            />
                            {watch("new_barcode_no") && (
                                <Button
                                    variant="text"
                                    color="secondary"
                                    disabled={!!barcodeUpdating}
                                    onClick={handleUpdateBarcode}
                                >
                                    Update
                                </Button>
                            )}
                        </div>
                    )}

                    <div className="w-full">
                        <Controller
                            name={"fix_cashback_amount"}
                            defaultValue=""
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    label={watch("cashback_type") == 'Fixed' ? "Fix Cashback in Flat" : "Fix Cashback in Percent"}
                                    type="number"
                                    variant="outlined"
                                    className="w-full"
                                    error={Boolean(errors?.fix_cashback_amount)}
                                    helperText={errors?.fix_cashback_amount?.message}
                                />
                            )}
                        />
                        <FormControl>
                            <RadioGroup
                                row
                                aria-labelledby="demo-row-radio-buttons-group-label"
                                name="row-radio-buttons-group"
                                defaultValue="Fixed"
                                onChange={(e) => {
                                    setValue("fix_cashback_amount", '')
                                    setValue("cashback_type", e.target.value)
                                }}
                            >
                                <FormControlLabel value="Fixed" control={<Radio />} label={
                                    <div className="text-sm">Fixed</div>
                                } />
                                <FormControlLabel value="Percent" control={<Radio />} label={
                                    <div className="text-sm">In Percent</div>
                                } />
                            </RadioGroup>
                        </FormControl>
                    </div>
                </form>
            </DialogContent>
            <DialogActions>
                <Button onClick={() => setShow(false)}>Cancel</Button>
                <Button
                    variant="contained"
                    color="secondary"
                    onClick={handleSubmit(onSubmit)}
                >
                    Add
                </Button>
            </DialogActions>
        </Dialog>
    )
}

export default ProductModal