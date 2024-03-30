import { IconButton, Typography } from "@mui/material"
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import React, { useState } from "react";
import DropdownPagination from "src/app/common/dropdown-pagination/DropdownPagination";
import { reverseCalculate } from "src/utils/calculateGSTPrice";
import apiService from "src/app/services/apiService/apiService";

function Products({ t, user, setProducts, products, setValue, isSameState, isTaxRequired }) {
    const [priceErrors, setPriceErrors] = useState(Array(products?.length).fill(''));
    const [unitErrors, setUnitErrors] = useState(Array(products?.length).fill(''))
    const [cashbackErrors, setCashbackErrors] = useState(Array(products?.length).fill(''))
    const [taxErrors, setTaxErrors] = useState(Array(products?.length).fill(''))
    const [productUpdating, setProductUpdating] = useState(false)

    function removeProduct(index) {
        const updated = products?.filter((item, key) => key != index && item)
        let total = 0
        updated?.map(item => {
            total += parseFloat(item?.amount)
        })
        setValue("sale_total", total)
        setValue("payable_amount", total)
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

        const tax = parseFloat(productToUpdate?.tax) || 0

        let subTotal = 0
        if (productToUpdate?.tax_type == 'inclusive') {
            subTotal = productToUpdate?.price * productToUpdate?.qty
        } else {
            const taxAmount = parseFloat(productToUpdate?.price) * Number(productToUpdate?.qty) * tax / 100
            subTotal = (parseFloat(productToUpdate?.price) * Number(productToUpdate?.qty)) + parseFloat(taxAmount)
        }

        productToUpdate.amount = subTotal

        let total = 0
        updatedProducts?.map(item => {
            total += parseFloat(item?.amount)
        })
        setValue("sale_total", (parseFloat(total))?.toFixed(2))
        setValue('payable_amount', (parseFloat(total))?.toFixed(2))
        setProducts(updatedProducts)
        setValue("products", updatedProducts)
    }

    function handleChange(value, field, index) {
        const modifiedProducts = products?.map((product, idx) => {
            if (index === idx) {
                const updatedProduct = {
                    ...product,
                    [field]: value
                };
                const price = parseFloat(updatedProduct.price) || 0;
                let per_unit_selling_price = 0
                if (updatedProduct?.tax_type == "inclusive") {
                    per_unit_selling_price = reverseCalculate(price, updatedProduct?.tax)
                } else {
                    per_unit_selling_price = price
                }
                if (isNaN(price) || price <= 0) {
                    const newErrors = [...priceErrors];
                    newErrors[index] = 'Price must be a valid positive number';
                    setPriceErrors(newErrors);
                    setValue("priceErrors", newErrors)
                } else {
                    const newErrors = [...priceErrors];
                    newErrors[index] = '';
                    setPriceErrors(newErrors);
                    setValue("priceErrors", newErrors)
                }

                if (updatedProduct?.cashback_type == 'Fixed') {
                    const cashback = parseFloat(updatedProduct.cashback) || '';
                    if (!updatedProduct?.purchase_price && cashback && cashback > price) {
                        const newErrors = [...cashbackErrors];
                        newErrors[index] = 'Cashback cannot be greater than selling price';
                        setCashbackErrors(newErrors);
                        setValue("cashbackErrors", newErrors);
                    } else if (updatedProduct?.purchase_price > 0 && cashback && cashback > (updatedProduct?.price - updatedProduct?.purchase_price)) {
                        const newErrors = [...cashbackErrors];
                        newErrors[index] = 'Cashback cannot be greater than profit';
                        setCashbackErrors(newErrors);
                        setValue("cashbackErrors", newErrors);
                    } else {
                        const newErrors = [...cashbackErrors];
                        newErrors[index] = '';
                        setCashbackErrors(newErrors);
                        setValue("cashbackErrors", newErrors);
                    }
                } else if (updatedProduct?.cashback_type == 'Percent') {
                    const cashback = parseFloat(updatedProduct?.cashback) || 0
                    if (cashback > 100) {
                        const newErrors = [...cashbackErrors]
                        newErrors[index] = 'Cashback cannot be greater than 100'
                        setCashbackErrors(newErrors)
                        setValue("cashbackErrors", newErrors)
                    } else {
                        const newErrors = [...cashbackErrors];
                        newErrors[index] = '';
                        setCashbackErrors(newErrors);
                        setValue("cashbackErrors", newErrors);
                    }
                }

                if (isTaxRequired) {
                    if (updatedProduct?.tax > 100) {
                        const newErrors = [...taxErrors]
                        newErrors[index] = 'Tax cannot be greater than 100.'
                        setTaxErrors(newErrors)
                        setValue("taxErrors", newErrors)
                    } else {
                        const newErrors = [...taxErrors]
                        newErrors[index] = ''
                        setTaxErrors(newErrors)
                        setValue("taxErrors", newErrors)
                    }
                }

                const tax = parseFloat(updatedProduct.tax) || 0;
                const qty = parseInt(updatedProduct.qty);

                let subTotal = 0
                if (updatedProduct?.tax_type == 'inclusive') {
                    subTotal = price * qty
                } else {
                    const taxAmount = parseFloat(updatedProduct?.price) * updatedProduct?.qty * tax / 100
                    subTotal = (parseFloat(price) * Number(qty)) + parseFloat(taxAmount)
                }

                updatedProduct.amount = subTotal
                updatedProduct.per_unit_selling_price = per_unit_selling_price
                const tax_value = per_unit_selling_price * tax / 100
                updatedProduct.tax_value = tax_value
                const newProfit = parseFloat(price) - parseFloat(updatedProduct.purchase_price);
                updatedProduct.profit = newProfit;

                return updatedProduct;
            }
            return product;
        });
        let total = 0
        modifiedProducts?.map(item => total += parseFloat(item?.amount))
        setValue("sale_total", (parseFloat(total))?.toFixed(2))
        setValue("payable_amount", (parseFloat(total))?.toFixed(2))
        setProducts(modifiedProducts);
        setValue("products", modifiedProducts)
    }

    function handleUnitChange(value, index) {
        const updatedProducts = [...products]
        const productToUpdate = updatedProducts?.[index]
        setProductUpdating(true)
        const _payload = new FormData()
        _payload.append("product_id", productToUpdate?.product?.id)
        _payload.append("unit_id", value?.id)
        apiService.productUnitUpdate(_payload).then(res => {
            if (res?.code == 200) {
                productToUpdate.unit = value
                setProducts(updatedProducts)
                setValue("products", updatedProducts)
            }
        }).catch(error => console.log(error)).finally(() => setProductUpdating(false))
    }

    function handleCashbackTypeChange(newValue, index) {
        const updatedProducts = [...products]
        const productToUpdate = updatedProducts?.[index]
        productToUpdate.cashback_type = newValue
        productToUpdate.cashback = ''
        setProducts(updatedProducts)
        setValue("products", updatedProducts)
    }

    return (
        <div className="mt-20 grid gap-10">
            <Typography className="text-lg font-medium"> {t("ADDEDITEMS")} </Typography>
            <div className="overflow-scroll w-full">
                <table className="w-full">
                    <thead style={{ background: 'aliceblue' }}>
                        <tr>
                            <th className="p-10 border min-w-[200px]"><Typography className="font-medium"> {t("PRODUCTNAME")} </Typography></th>
                            <th className="p-10 border"><Typography className="font-medium"> {t("BARCODENUMBER")} </Typography></th>
                            <th className="p-10 border"><Typography className="font-medium"> {t("QUANTITY")} </Typography></th>
                            <th className="p-10 border"><Typography className="font-medium"> {t("SELLINGPRICE")} </Typography></th>
                            <th className="p-10 border"><Typography className="font-medium"> {t("UNIT")} </Typography></th>
                            {isTaxRequired && (
                                <React.Fragment>
                                    <th className="p-10 border"><Typography className="font-medium"> {t("TAXTYPE")} </Typography></th>
                                    <th className="p-10 border"><Typography className="font-medium"> {t("TAXPERCENT")} </Typography></th>
                                </React.Fragment>
                            )}
                            {isTaxRequired && (
                                <React.Fragment>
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
                                </React.Fragment>
                            )}
                            <th className="p-10 border"><Typography className="font-medium"> {t("CASHBACK")} </Typography></th>
                            <th className="p-10 border"><Typography className="font-medium"> {t("CASHBACKTYPE")} </Typography></th>
                            <th className="p-10 border"><Typography className="font-medium"> {t("SUBTOTAL")} </Typography></th>
                            <th className="p-10 border"><DeleteOutlinedIcon /></th>
                        </tr>
                    </thead>
                    <tbody>
                        {products?.map((product, index) => {
                            const taxAmount = Number(product?.tax_value) * product?.qty
                            let igst = taxAmount
                            const sgst = (parseFloat(igst))?.toFixed(2) / 2
                            const cgst = igst - (parseFloat(sgst))?.toFixed(2)

                            return (
                                <tr key={index}>
                                    <td className="border" align="center">
                                        <Typography className="font-semibold">
                                            #{index + 1} {product?.product?.label}
                                        </Typography>
                                        {product?.imei && (
                                            <Typography className="font-medium text-sm mt-4">
                                                IMEI/Serial No: {product?.imei}
                                            </Typography>
                                        )}
                                    </td>
                                    <td className="border" align="center">
                                        <Typography className="font-semibold">
                                            {product?.barcode_no || "--"}
                                        </Typography>
                                    </td>
                                    <td className="border p-[10px]" align="center">
                                        {!product?.imei ? (
                                            <div className="flex justify-center gap-5 items-center">
                                                <button
                                                    type="button"
                                                    className="disabled:opacity-30"
                                                    disabled={product?.qty == 1}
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
                                                    value={product?.qty}
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => handleChangeQty("increment", index)}
                                                >
                                                    +
                                                </button>
                                            </div>
                                        ) : (
                                            <Typography className="font-medium text-sm">
                                                {product?.qty}
                                            </Typography>
                                        )}
                                    </td>
                                    <td className="border p-10" align="center">
                                        <input
                                            type="number"
                                            className="bg-gray-50 w-[100px] text-center border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-[10px] dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                            placeholder="Selling Price"
                                            value={product?.price}
                                            onChange={(e) => handleChange(e.target.value, 'price', index)}
                                        />
                                        {priceErrors?.[index] && (
                                            <Typography className="text-sm text-red-600 mt-2">
                                                {priceErrors?.[index]}
                                            </Typography>
                                        )}
                                    </td>
                                    <td className="border p-10" align="center">
                                        {product?.item_type == 'Product' ? (
                                            <React.Fragment>
                                                <DropdownPagination
                                                    label={t("UNIT")}
                                                    onChange={(event, item) => {
                                                        handleUnitChange(item, index)
                                                    }}
                                                    disablePortal
                                                    disabled={Boolean(productUpdating)}
                                                    value={product?.unit}
                                                    filterOptions={(options) => options}
                                                    resource="unit"
                                                    className="w-[200px]"
                                                />
                                                {unitErrors?.[index] && (
                                                    <Typography className="text-sm text-red-600 mt-2">
                                                        {unitErrors?.[index]}
                                                    </Typography>
                                                )}
                                            </React.Fragment>
                                        ) : (
                                            <Typography>--</Typography>
                                        )}
                                    </td>
                                    {isTaxRequired && (
                                        <td className="border" align="center">
                                            <Typography className="capitalize">{product?.tax_type}</Typography>
                                        </td>
                                    )}
                                    {isTaxRequired && (
                                        <td className="border p-10" align="center">
                                            {product?.isTaxEditable ? (
                                                <React.Fragment>
                                                    <input
                                                        type="number"
                                                        className="bg-gray-50 text-center border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-[150px] p-[10px] dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                                        placeholder="Tax"
                                                        value={product?.tax || 0}
                                                        onChange={(e) => handleChange(e.target.value, 'tax', index)}
                                                    />
                                                    {taxErrors?.[index] && (
                                                        <Typography className="text-sm text-red-600 mt-2">
                                                            {taxErrors?.[index]}
                                                        </Typography>
                                                    )}
                                                </React.Fragment>
                                            ) : (
                                                <Typography>
                                                    {product?.tax}
                                                </Typography>
                                            )}
                                        </td>
                                    )}
                                    {isTaxRequired && (
                                        <React.Fragment>
                                            {isSameState ? (
                                                <React.Fragment>
                                                    <td className="border" align="center">
                                                        <Typography className="min-w-[100px]">{cgst?.toFixed(2) || 0}</Typography>
                                                    </td>
                                                    <td className="border" align="center">
                                                        <Typography className="min-w-[100px]">{sgst?.toFixed(2) || 0}</Typography>
                                                    </td>
                                                </React.Fragment>
                                            ) : (
                                                <td className="border" align="center">
                                                    <Typography className="min-w-[100px]">{igst?.toFixed(2) || 0}</Typography>
                                                </td>
                                            )}
                                        </React.Fragment>
                                    )}
                                    <td className="border p-10" align="center">
                                        {user?.data?.selected_store?.able_to_cashback ? (
                                            <Typography> 0 </Typography>
                                        ) : (
                                            <React.Fragment>
                                                <input
                                                    type="number"
                                                    className="bg-gray-50 w-[100px] text-center border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-[10px] dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                                                    placeholder="Cashback"
                                                    value={product?.cashback || ''}
                                                    onChange={(e) => handleChange(e.target.value, 'cashback', index)}
                                                />
                                                {cashbackErrors?.[index] && (
                                                    <Typography className="text-sm text-red-600 mt-2">
                                                        {cashbackErrors?.[index]}
                                                    </Typography>
                                                )}
                                            </React.Fragment>
                                        )}
                                    </td>
                                    <td className="border" align="center">
                                        {user?.data?.selected_store?.able_to_cashback ? (
                                            <Typography> {product?.cashback_type} </Typography>
                                        ) : (
                                            <select
                                                className="p-[5px] text-[14px]"
                                                value={product?.cashback_type}
                                                onChange={(e) => handleCashbackTypeChange(e.target.value, index)}
                                            >
                                                <option value="Fixed">
                                                    {t("FIXED")}
                                                </option>
                                                <option value="Percent">
                                                    {t("INPERCENT")}
                                                </option>
                                            </select>
                                        )}
                                    </td>
                                    <td className="border" align="center">
                                        <Typography>{(parseFloat(product?.amount))?.toFixed(2)}</Typography>
                                    </td>
                                    <td className="border" align="center">
                                        <IconButton onClick={() => removeProduct(index)}>
                                            <DeleteOutlinedIcon sx={{ color: 'red' }} />
                                        </IconButton>
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Products