import { IconButton, Typography, Button, Dialog, DialogContent, DialogActions, AppBar, Toolbar } from "@mui/material"
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import { useState } from "react";
import apiService from "src/app/services/apiService/apiService";
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice";

function Products({ setProducts, products, setValue, requested_sell_id }) {
    const [isDeleting, setIsDeleting] = useState(false)
    const [deleteModal, setDeleteModal] = useState({ show: false, quotation_product_id: null })

    function removeProduct(selected, index) {
        if (!selected?.quotation_product_id) {
            const updated = products?.filter((item, key) => key != index)
            let total = 0
            updated?.map(item => {
                total += parseInt(item?.amount)
            })
            setValue("total", total)
            setValue("payable_amount", total)
            setValue("products", updated)
            setProducts(updated)
        } else {
            setDeleteModal({ quotation_product_id: selected?.quotation_product_id, show: true })
        }
    }

    function handleDeleteProduct() {
        setIsDeleting(true)
        apiService.deleteQuotationProduct(deleteModal?.quotation_product_id).then(res => {
            if (res?.status == 200) {
                const updated = products?.filter(item => item?.quotation_product_id != deleteModal?.quotation_product_id)
                let total = 0
                updated?.map(item => {
                    total += parseInt(item?.amount)
                })
                setValue("total", total)
                setValue("payable_amount", total)
                setValue("products", updated)
                setProducts(updated)
                setDeleteModal({ show: false, quotation_product_id: null })
                store.dispatch(showMessage({ message: res?.message, variant: 'success' }))
            }
        }).catch(error => console.log(error)).finally(() => setIsDeleting(false))
    }

    function handleDecrementQuantity(index) {
        const updatedProducts = [...products]
        const productToUpdate = updatedProducts?.[index]
        if (productToUpdate?.quantity > 1) {
            productToUpdate.quantity -= 1
            productToUpdate.amount = Number(productToUpdate?.price) * Number(productToUpdate?.quantity)
            let total = 0
            updatedProducts?.map(item => {
                total += Number(item?.amount)
            })
            setValue("total", total)
            setValue("payable_amount", total)
            setValue("products", updatedProducts)
            setProducts(updatedProducts)
        } else {
            setDeleteModal({ quotation_product_id: productToUpdate?.quotation_product_id, show: true })
        }
    }

    function handleIncrementQuantity(index) {
        const updatedProducts = [...products]
        const productToUpdate = updatedProducts?.[index]
        if (Number(productToUpdate?.quantity) <= Number(productToUpdate?.purchase_available_qty)) {
            productToUpdate.quantity = Number(productToUpdate?.quantity) + 1
            productToUpdate.amount = Number(productToUpdate?.price) * Number(productToUpdate?.quantity)
            let total = 0
            updatedProducts?.map(item => {
                total += Number(item?.amount)
            })
            setValue("total", total)
            setValue("payable_amount", total)
            setValue("products", updatedProducts)
            setProducts(updatedProducts)
        } else {
            alert('Quantity not available.')
        }
    }

    return (
        <div className="mt-20 grid gap-10">
            <Typography className="text-lg font-medium">Added Items</Typography>
            <table>
                <thead style={{ background: 'aliceblue' }}>
                    <tr>
                        <th className="p-10 border"><Typography className="font-medium">Sr. No.</Typography></th>
                        <th className="p-10 border"><Typography className="font-medium">Product Name</Typography></th>
                        <th className="p-10 border"><Typography className="font-medium">Quantity</Typography></th>
                        <th className="p-10 border"><Typography className="font-medium">Price</Typography></th>
                        <th className="p-10 border"><Typography className="font-medium">Tax (%)</Typography></th>
                        <th className="p-10 border"><Typography className="font-medium">Amount</Typography></th>
                        <th className="p-10 border"><DeleteOutlinedIcon /></th>
                    </tr>
                </thead>
                <tbody>
                    {products?.map((product, index) => {
                        return (
                            <tr key={index}>
                                <td className="border" align="center">
                                    <Typography>{index + 1}</Typography>
                                </td>
                                <td className="border" align="center">
                                    <Typography>{product?.product_id?.label}</Typography>
                                </td>
                                <td className="border p-[10px]" align="center">
                                    {requested_sell_id ? (
                                        <div className="flex justify-center items-center gap-20">
                                            <Button
                                                onClick={() => handleDecrementQuantity(index)}
                                            >
                                                -
                                            </Button>
                                            <input
                                                type="number"
                                                id="number-input"
                                                aria-describedby="helper-text-explanation"
                                                className="bg-gray-50 text-center border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-fit p-[10px] dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                                placeholder="Quantity"
                                                disabled
                                                value={product?.quantity}
                                            />
                                            <Button
                                                disabled={Number(product?.quantity) >= Number(product?.purchase_available_qty)}
                                                onClick={() => handleIncrementQuantity(index)}
                                            >
                                                +
                                            </Button>
                                        </div>
                                    ) : (
                                        <Typography>{product?.quantity}</Typography>
                                    )}
                                </td>
                                <td className="border" align="center">
                                    <Typography>{product?.price}</Typography>
                                </td>
                                <td className="border" align="center">
                                    <Typography>{product?.tax?.id || 0}</Typography>
                                </td>
                                <td className="border" align="center">
                                    <Typography>{product?.amount}</Typography>
                                </td>
                                <td className="border" align="center">
                                    <IconButton disabled={Boolean(isDeleting)} onClick={() => removeProduct(product, index)}>
                                        <DeleteOutlinedIcon sx={{ color: 'red' }} />
                                    </IconButton>
                                </td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>

            <Dialog
                open={deleteModal.show}
                onClose={() => setDeleteModal({ show: false, data: null })}
                fullWidth
                maxWidth="sm"
            >
                <AppBar position="static" elevation={1}>
                    <Toolbar className="flex w-full">
                        <Typography variant="subtitle1" color="inherit">
                            Delete Confirmation
                        </Typography>
                    </Toolbar>
                </AppBar>
                <DialogContent classes={{ root: "p-20" }}>
                    <Typography className="font-semibold text-[20px]">
                        Are you sure you want to delete this product?
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button
                        className="whitespace-nowrap mx-4 w-fit"
                        variant="contained"
                        onClick={() => setDeleteModal({ show: false, data: null })}
                    >
                        Cancel
                    </Button>
                    <Button
                        className="whitespace-nowrap mx-4 w-fit"
                        variant="contained"
                        color="error"
                        disabled={Boolean(isDeleting)}
                        onClick={handleDeleteProduct}
                    >
                        Yes
                    </Button>
                </DialogActions>
            </Dialog>
        </div>
    )
}

export default Products