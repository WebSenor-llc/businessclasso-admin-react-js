import { IconButton, Typography } from "@mui/material"
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import React from "react";

function Products({ t, user, isSameState, products, setProducts, form }) {

    function removeProduct(index) {
        const updatedProducts = products?.filter((product, key) => key != index && product)
        setProducts(updatedProducts)
    }

    function handleChangeQty(type, index) {
        const updatedProducts = [...products]
        const productToUpdate = updatedProducts?.[index]
        if (type == "increment") {
            productToUpdate.return_qty += 1
        } else {
            productToUpdate.return_qty -= 1
        }
        productToUpdate.amount = productToUpdate?.return_qty * productToUpdate?.price
        setProducts(updatedProducts)
    }

    return (
        <div clasName="px-5 mt-20 overflow-scroll w-full">
            <table className="w-full">
                <thead style={{ background: 'aliceblue' }}>
                    <tr>
                        <th className="p-10 border min-w-[200px]"><Typography className="font-medium"> {t("PRODUCTNAME")} </Typography></th>
                        <th className="p-10 border"><Typography className="font-medium"> {t("SELLINGPRICE")} </Typography></th>
                        <th className="p-10 border"><Typography className="font-medium"> {t("TAXPERCENT")} </Typography></th>
                        {isSameState ? (
                            <React.Fragment>
                                <th className="p-10 border">
                                    <Typography className="font-medium">
                                        {t("CGST")} {user?.data?.selected_store?.currency_data?.symbol}
                                    </Typography>
                                </th>
                                <th className="p-10 border">
                                    <Typography className="font-medium">
                                        {t("SGST")} {user?.data?.selected_store?.currency_data?.symbol}
                                    </Typography>
                                </th>
                            </React.Fragment>
                        ) : (
                            <th className="p-10 border">
                                <Typography className="font-medium">
                                    {t("IGST")} {user?.data?.selected_store?.currency_data?.symbol}
                                </Typography>
                            </th>
                        )}
                        <th className="p-10 border"><Typography className="font-medium"> {t("SOLDQUANTITY")} </Typography></th>
                        {form?.return_type?.id == "Partially" && (
                            <th className="p-10 border"><Typography className="font-medium"> {t("RETURNQUANTITY")} </Typography></th>
                        )}
                        <th className="p-10 border"><Typography className="font-medium"> {t("SUBTOTAL")} </Typography></th>
                        {form?.return_type?.id == "Partially" && products?.length != 1 && (
                            <th className="p-10 border"><DeleteOutlinedIcon /></th>
                        )}
                    </tr>
                </thead>
                <tbody>
                    {products?.map((product, index) => {
                        const taxAmount = (product?.tax_value || 0) * product?.quantity
                        let igst = taxAmount
                        const sgst = (parseFloat(igst))?.toFixed(2) / 2
                        const cgst = igst - (parseFloat(sgst))?.toFixed(2)

                        const price = parseFloat(product?.price) + parseFloat(product?.tax_value)
                        const subtotal = price * product?.quantity

                        return (
                            <tr key={index}>
                                <td className="border p-[15px]" align="center">
                                    <Typography className="font-semibold">
                                        #{index + 1} {product?.product_id?.label}
                                    </Typography>
                                    {product?.common_identifier && (
                                        <Typography className="font-medium mt-3 text-sm">
                                            IMEI / Serial No.{product?.common_identifier}
                                        </Typography>
                                    )}
                                </td>
                                <td className="border" align="center">
                                    <Typography>
                                        {(parseFloat(product?.price))?.toFixed(2) || ""}
                                    </Typography>
                                </td>
                                <td className="border" align="center">
                                    <Typography>
                                        {user?.data?.selected_store?.currency_data?.symbol} {taxAmount?.toFixed(2) || 0} @GST {(parseFloat(product?.tax || 0))?.toFixed(2) || 0}%
                                    </Typography>
                                </td>
                                {isSameState ? (
                                    <React.Fragment>
                                        <td className="border" align="center">
                                            <Typography>
                                                {(parseFloat(cgst))?.toFixed(2) || 0}
                                            </Typography>
                                        </td>
                                        <td className="border" align="center">
                                            <Typography>
                                                {(parseFloat(sgst))?.toFixed(2) || 0}
                                            </Typography>
                                        </td>
                                    </React.Fragment>
                                ) : (
                                    <td className="border" align="center">
                                        <Typography>
                                            {(parseFloat(igst))?.toFixed(2) || 0}
                                        </Typography>
                                    </td>
                                )}
                                <td className="border" align="center">
                                    <Typography>
                                        {product?.quantity}
                                    </Typography>
                                </td>
                                {form?.return_type?.id == "Partially" && (
                                    <td className="border p-[10px]" align="center">
                                        <div className="flex justify-center gap-5 items-center">
                                            <button
                                                type="button"
                                                className="disabled:opacity-30"
                                                disabled={product?.return_qty == 1}
                                                onClick={() => handleChangeQty("decrement", index)}
                                            >
                                                -
                                            </button>
                                            <input
                                                type="number"
                                                id="number-input"
                                                aria-describedby="helper-text-explanation"
                                                className="bg-gray-50 w-[100px] text-center border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-[10px] dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                                placeholder="Quantity"
                                                disabled
                                                value={product?.return_qty}
                                            />
                                            <button
                                                type="button"
                                                className="disabled:opacity-30"
                                                disabled={product?.return_qty == product?.quantity}
                                                onClick={() => handleChangeQty("increment", index)}
                                            >
                                                +
                                            </button>
                                        </div>
                                    </td>
                                )}
                                <td className="border" align="center">
                                    <Typography>
                                        {(parseFloat(subtotal))?.toFixed(2) || ""}
                                    </Typography>
                                    <Typography className="mt-2 italic text-sm">
                                        ({user?.data?.selected_store?.currency_data?.symbol} {(parseFloat(product?.price))?.toFixed(2)} x {product?.quantity} + {taxAmount?.toFixed(2) || 0})
                                    </Typography>
                                </td>
                                {form?.return_type?.id == "Partially" && products?.length != 1 && (
                                    <td className="border" align="center">
                                        <IconButton
                                            disabled={Boolean(products?.length == 1)}
                                            onClick={() => removeProduct(index)}
                                        >
                                            <DeleteOutlinedIcon sx={{ color: 'red' }} />
                                        </IconButton>
                                    </td>
                                )}
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>
    )
}

export default Products