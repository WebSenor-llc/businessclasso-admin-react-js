import { IconButton, Typography, Button } from "@mui/material"
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import EditIcon from '@mui/icons-material/Edit';
import AppConfig from "src/utils/appConfig";
import React from "react";

function Products({ user, setProducts, products, setValue, purchase_id, sell_id, setEditProduct }) {
    const selected_store = user?.data?.selected_store

    function removeProduct(index) {
        const updated = products?.filter((item, key) => key != index)
        let total = 0
        updated?.map(item => {
            total += parseInt(item?.amount) * item?.qty
        })
        setValue("total", total)
        setValue("purchase_paid", total)
        setValue("products", updated)
        setProducts(updated)
    }

    function handleChangeQty(type, index) {
        const updatedProducts = [...products]
        const productToUpdate = updatedProducts[index]
        if (type == 'increment') {
            productToUpdate.qty += 1
        } else {
            productToUpdate.qty -= 1
        }
        // let taxPrice = 0
        // if (productToUpdate?.tax_type == 'exclusive') {
        //     taxPrice = (parseInt(productToUpdate?.amount) * parseInt(productToUpdate?.qty) * (parseInt(productToUpdate?.tax?.id)) || 0) / 100
        // }
        // productToUpdate.per_product_price = parseInt(productToUpdate?.amount) * parseInt(productToUpdate?.qty) + taxPrice

        if (productToUpdate?.tax_type == 'exclusive') {
            productToUpdate.per_product_price = (parseFloat(productToUpdate?.amount) * (productToUpdate?.qty))
        } else {
            productToUpdate.per_product_price = (parseFloat(productToUpdate?.amount) * parseFloat(productToUpdate?.qty)) * (100 / (100 + parseFloat(productToUpdate?.tax?.id)))
        }

        let total = 0
        updatedProducts?.map(item => {
            total += parseInt(item?.amount) * item?.qty
        })
        setValue("total", total)
        setValue('purchase_paid', total)
        setProducts(updatedProducts)
        setValue("products", updatedProducts)
    }

    function handleEditProduct(product) {
        setEditProduct({ product, show: true })
    }

    return (
        <div className="mt-20 grid gap-10">
            <Typography className="text-lg font-medium">Added Items</Typography>
            <div className="w-full overscroll-scroll">
                <table className="w-full">
                    <thead style={{ background: 'aliceblue' }}>
                        <tr>
                            <th className="p-10 border"><Typography className="font-medium">Sr. No.</Typography></th>
                            <th className="p-10 border"><Typography className="font-medium">Product Name</Typography></th>
                            <th className="p-10 border w-[150px]"><Typography className="font-medium">Quantity</Typography></th>
                            <th className="p-10 border"><Typography className="font-medium">Price</Typography></th>
                            <React.Fragment>
                                <th className="p-10 border"><Typography className="font-medium">Tax (%)</Typography></th>
                                <th className="p-10 border"><Typography className="font-medium">GST Type</Typography></th>
                            </React.Fragment>
                            <th className="p-10 border"><Typography className="font-medium">Amount</Typography></th>
                            {!purchase_id && !sell_id && <th className="p-10 border"><DeleteOutlinedIcon /></th>}
                            {(purchase_id || sell_id) && <th className="p-10 border"> <EditIcon /></th>}
                        </tr>
                    </thead>
                    <tbody>
                        {products?.map((product, index) => (
                            <tr key={index}>
                                <td className="border" align="center">
                                    <Typography>{index + 1}</Typography>
                                </td>
                                <td className="border" align="center">
                                    <Typography>{product?.product_id?.label}</Typography>
                                </td>
                                <td className="border p-[10px]" align="center">
                                    {(purchase_id || sell_id) ? (
                                        <Typography> {product?.qty} </Typography>
                                    ) : (
                                        <div className="flex justify-center items-center gap-20">
                                            <Button
                                                disabled={product?.qty == 1}
                                                onClick={() => handleChangeQty("decrement", index)}
                                            >
                                                -
                                            </Button>
                                            <input
                                                type="number"
                                                id="number-input"
                                                aria-describedby="helper-text-explanation"
                                                className="bg-gray-50 text-center border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-[100px] p-[10px] dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                                placeholder="Quantity"
                                                disabled
                                                value={product?.qty}
                                            />
                                            <Button onClick={() => handleChangeQty("increment", index)}>
                                                +
                                            </Button>
                                        </div>
                                    )}
                                </td>
                                <td className="border" align="center">
                                    <Typography>
                                        {parseFloat(product?.per_unit_purchase_price)?.toFixed(2)}
                                    </Typography>
                                </td>
                                <React.Fragment>
                                    <td className="border" align="center">
                                        <Typography>{product?.tax?.id || 0}</Typography>
                                    </td>
                                    <td className="border" align="center">
                                        <Typography>{product?.tax_type?.charAt?.(0)?.toUpperCase() + product?.tax_type?.slice?.(1)}</Typography>
                                    </td>
                                </React.Fragment>
                                <td className="border" align="center">
                                    <Typography>
                                        {parseFloat(product?.per_product_price)?.toFixed(2)}
                                    </Typography>
                                </td>
                                {(!purchase_id && !sell_id) && (
                                    <td className="border" align="center">
                                        <IconButton onClick={() => removeProduct(index)}>
                                            <DeleteOutlinedIcon sx={{ color: 'red' }} />
                                        </IconButton>
                                    </td>
                                )}
                                {(purchase_id || sell_id) && (
                                    <td className="border" align="center">
                                        <IconButton onClick={() => handleEditProduct(product)}>
                                            <EditIcon sx={{ color: 'black' }} />
                                        </IconButton>
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div >
    )
}

export default Products