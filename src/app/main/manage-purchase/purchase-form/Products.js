import { IconButton, Typography } from "@mui/material"
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import EditIcon from '@mui/icons-material/Edit';
import AppConfig from "src/utils/appConfig";
import React from "react";
import { calculateExclusivePrice } from "src/utils/calculateGSTPrice";

function Products({ t, clearErrors, user, setProducts, products, setValue, purchase_id, sell_id, setEditProduct }) {
    function removeProduct(index) {
        const updated = products?.filter((item, key) => key != index)
        let total = 0
        updated?.map(item => {
            total += parseFloat(item?.amount) * item?.qty
        })
        setValue("total", total)
        setValue("purchase_paid", (parseFloat(total))?.toFixed(2) || 0)
        setValue("products", updated)
        setProducts(updated)
        clearErrors("purchase_paid")
    }

    function handleChangeQty(type, index) {
        const updatedProducts = [...products]
        const productToUpdate = updatedProducts[index]

        if (type == "increment") {
            productToUpdate.qty += 1
        } else {
            productToUpdate.qty -= 1
        }

        let total = 0
        updatedProducts?.map(item => {
            if (item?.tax_type == 'inclusive') {
                total += item?.amount * item?.qty
            } else {
                total += calculateExclusivePrice(parseFloat(item?.amount) * item?.qty, parseFloat(item?.tax?.id))
            }
        })
        setValue("total", total)
        setValue('purchase_paid', (parseFloat(total))?.toFixed(2) || 0)
        setProducts(updatedProducts)
        setValue("products", updatedProducts)
    }

    function handleEditProduct(product) {
        const tempProduct = { ...product }
        if (product?.tax_type == "exclusive") {
            tempProduct.per_unit_purchase_price = parseFloat(product?.amount) + parseFloat(product?.tax_value)
            tempProduct.per_unit_selling_price = parseFloat(product?.selling_price) + parseFloat(product?.sell_tax_value)
        }
        setEditProduct({ product: tempProduct, show: true })
    }

    return (
        <div className="mt-20 grid gap-10">
            <Typography className="text-lg font-medium">
                {t("ADDEDITEMS")}
            </Typography>
            <div className="w-full overscroll-scroll">
                <table className="w-full">
                    <thead style={{ background: 'aliceblue' }}>
                        <tr>
                            <th className="p-10 border"><Typography className="font-medium"> {t("PRODUCTNAME")} </Typography></th>
                            <th className="p-10 border w-[150px]"><Typography className="font-medium"> {t("QUANTITY")} </Typography></th>
                            <th className="p-10 border"><Typography className="font-medium"> {t("PRICE")} </Typography></th>
                            <th className="p-10 border"><Typography className="font-medium"> {t("TAXPERCENT")} </Typography></th>
                            <th className="p-10 border"><Typography className="font-medium"> {t("SUBTOTAL")} </Typography></th>
                            {!purchase_id && !sell_id && <th className="p-10 border"><DeleteOutlinedIcon /></th>}
                            {(purchase_id || sell_id) && <th className="p-10 border"> <EditIcon /></th>}
                        </tr>
                    </thead>
                    <tbody>
                        {products?.map((product, index) => {
                            const taxAmount = product?.tax_value * product?.qty
                            let price = 0
                            if (product?.tax_type == "exclusive") {
                                price = parseFloat(product?.per_unit_purchase_price)
                            } else {
                                price = parseFloat(product?.per_unit_purchase_price) + parseFloat(product?.tax_value || 0)
                            }
                            const subtotal = (parseFloat(price))?.toFixed(2) * product?.qty

                            return (
                                <tr key={index}>
                                    <td className="border" align="center">
                                        <div className="py-3">
                                            <Typography className="font-semibold">
                                                #{index + 1} {product?.product_id?.label}
                                            </Typography>
                                            {product?.imei && (
                                                <Typography className="text-sm font-medium mt-3">
                                                    IMEI / Serial No. {product?.imei}
                                                </Typography>
                                            )}
                                        </div>
                                        {!product?.unit_id?.id && (
                                            <Typography className="text-sm text-red-600 mt-2">
                                                Please select Unit
                                            </Typography>
                                        )}
                                    </td>
                                    <td className="border p-[10px]" align="center">
                                        {(purchase_id || sell_id || product?.is_imei) ? (
                                            <Typography> {product?.qty} </Typography>
                                        ) : (
                                            <div className="flex justify-center items-center gap-5">
                                                <button
                                                    className="disabled:opacity-30"
                                                    type="button"
                                                    disabled={product?.qty == 1}
                                                    onClick={() => handleChangeQty("decrement", index)}
                                                >
                                                    -
                                                </button>
                                                <input
                                                    type="number"
                                                    id="number-input"
                                                    aria-describedby="helper-text-explanation"
                                                    className="bg-gray-50 text-center border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-[100px] p-[10px] dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                                    placeholder="Quantity"
                                                    disabled
                                                    value={product?.qty}
                                                />
                                                <button
                                                    className="disabled:opacity-30"
                                                    type="button"
                                                    onClick={() => handleChangeQty("increment", index)}
                                                >
                                                    +
                                                </button>
                                            </div>
                                        )}
                                    </td>
                                    <td className="border" align="center">
                                        {product?.tax_type == 'inclusive' ? (
                                            <Typography>
                                                {product?.per_unit_purchase_price ? (parseFloat(product?.per_unit_purchase_price))?.toFixed(2) : 0}
                                            </Typography>
                                        ) : (
                                            <Typography>
                                                {product?.amount ? (parseFloat(product?.amount))?.toFixed(2) : 0}
                                            </Typography>
                                        )}
                                    </td>
                                    <td className="border" align="center">
                                        <Typography>
                                            {user?.data?.selected_store?.currency_data?.symbol} {taxAmount?.toFixed(2) || 0} @GST {(parseFloat(product?.tax?.id))?.toFixed(2) || 0}%
                                        </Typography>
                                    </td>
                                    <td className="border" align="center">
                                        <Typography>
                                            {user?.data?.selected_store?.currency_data?.symbol} {(parseFloat(subtotal)?.toFixed(2)) || 0}
                                        </Typography>
                                        <Typography className="mt-2 italic text-sm">
                                            ({user?.data?.selected_store?.currency_data?.symbol} {product?.tax_type == 'inclusive' ? (parseFloat(product?.per_unit_purchase_price))?.toFixed(2) : product?.amount?.toFixed(2)} x {product?.qty} + {taxAmount?.toFixed(2) || 0})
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
                            )
                        })}
                    </tbody>
                </table>
            </div>
        </div >
    )
}

export default Products