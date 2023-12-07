import { yupResolver } from "@hookform/resolvers/yup";
import { Dialog, DialogContent, AppBar, Toolbar, Typography, DialogActions, TextField, Button, Slide } from "@mui/material"
import React from "react";
import { useForm, Controller } from "react-hook-form";
import * as yup from "yup"

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

const schema = yup.object().shape({
    product_name: yup.string().required("Product name is required."),
    qty: yup.number().required("Quantity is required.").typeError("Quantity is required.")
        .min(1, "Quantity can not be less than 1."),
    price: yup.number().required("Price is required.").typeError("Price is required.")
        .min(1, "Price can not be less than 1.")
})

function ProductModal({ show, setShow, setProducts, products, setPrevValue, clearPrevErrors }) {
    const { handleSubmit, control, watch, setValue, formState: { errors } } =
        useForm({ mode: 'onChange', resolver: yupResolver(schema) })

    function onSubmit(data) {
        const temp = [...products]
        temp.push(data)
        let total = 0
        temp.map(item => {
            total += parseInt(item?.amount)
        })
        setPrevValue("sale_total", total)
        setPrevValue("payable_amount", total)
        setPrevValue("products", temp)
        clearPrevErrors("products")
        setProducts(temp)
        setShow(false)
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
                    minWidth: '40%'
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
                <div className="grid md:grid-cols-3 gap-10 py-10">
                    <Controller
                        name="product_name"
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label="Product Name"
                                type="text"
                                variant="outlined"
                                error={errors?.product_name?.message || ""}
                                helperText={errors?.product_name?.message || ""}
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
                                label="Quantity"
                                type="number"
                                variant="outlined"
                                onChange={(e) => {
                                    field.onChange(e)
                                    const amount = (parseInt(e.target.value) || 0) * (parseInt(watch("price")) || 0)
                                    setValue("amount", amount)
                                }}
                                error={errors?.qty?.message || ""}
                                helperText={errors?.qty?.message || ""}
                            />
                        )}
                    />
                    <Controller
                        name="price"
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label="Price"
                                type="number"
                                variant="outlined"
                                onChange={(e) => {
                                    field.onChange(e)
                                    const amount = (parseInt(e.target.value) || 0) * (parseInt(watch("qty")) || 0)
                                    setValue("amount", amount)
                                }}
                                error={errors?.price?.message || ""}
                                helperText={errors?.price?.message || ""}
                            />
                        )}
                    />
                    <Controller
                        name="amount"
                        defaultValue=""
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label="Amount"
                                type="number"
                                variant="outlined"
                                disabled
                                error={errors?.amount?.message || ""}
                                helperText={errors?.amount?.message || ""}
                            />
                        )}
                    />
                </div>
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