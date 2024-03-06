import FusePageSimple from "@fuse/core/FusePageSimple";
import store from "app/store/index"
import React, { useEffect, useState } from "react"
import { useLocation, useParams, useNavigate } from "react-router-dom"
import { styled } from "@mui/material/styles"
import FuseAnimate from "@fuse/core/FuseAnimate";
import { Typography, Icon, Divider } from "@mui/material"
import dayjs from "dayjs";
import { calculateExclusivePrice } from "src/utils/calculateGSTPrice";
import FuseLoading from "@fuse/core/FuseLoading";
import { navbarToggle } from "app/store/fuse/navbarSlice";

const Root = styled(FusePageSimple)(() => ({
    "& .FusePageSimple-header": {
        backgroundColor: "transparent",
        "& > .container": {
            maxWidth: "100%",
        },
    },
}));

function ThermalInvoice() {
    const navigate = useNavigate()
    const location = useLocation()
    const { user } = store.getState()
    const { invoice_type } = useParams()
    const [loading, setloading] = useState(false)
    const { data, products } = location?.state || {}
    const [dueAmount, setDueAmount] = useState(0)
    const [totalAmount, setTotalAmount] = useState(0)
    const [netPayableAmount, setNetPayableAmount] = useState(0)
    const [taxAmounts, setTaxAmounts] = useState({ igst: 0, cgst: 0 })
    const currency = user?.data?.selected_store?.currency_data?.symbol
    const isSameState = data?.supply_state == user?.data?.selected_store?.state

    useEffect(() => {
        if (products?.length) {
            let total = 0
            let igst = 0
            const paidAmount = invoice_type == "purchase" ? data?.purchase_paid : data?.sale_paid

            products?.forEach(product => {
                const quantity = invoice_type == "purchase" ? product?.qty_stock : invoice_type == "quick-sell" ? product?.qty : product?.total_qty
                const priceKey = invoice_type == "purchase" ? product?.purchase_price : invoice_type == "quick-sell" ? product?.price : product?.per_product_price

                igst += parseFloat(product?.tax_value || 0)
                let subTotal = 0
                if (product?.tax_type == 'inclusive') {
                    const price = parseFloat(priceKey) + parseFloat(product?.tax_value || 0)
                    subTotal = price * quantity
                    total += subTotal
                } else {
                    const price = calculateExclusivePrice(parseFloat(priceKey), product?.tax)
                    subTotal = quantity * price
                    total += subTotal
                }
            })

            const cgst = igst / 2
            setTaxAmounts({ igst: igst || 0, cgst: cgst || 0 })
            const due = parseFloat(total) - parseFloat(paidAmount)
            setNetPayableAmount(paidAmount)
            setDueAmount(due)
            setTotalAmount(total)
        }

        store.dispatch(navbarToggle())

        setTimeout(() => {
            window.print()
        }, 1000)
    }, [])

    return (
        <Root
            header={
                <div className="flex flex-col sm:flex-row space-y-16 sm:space-y-0 flex-1 w-full items-center justify-between py-32 px-24 md:px-32">
                    <FuseAnimate animation="transition.slideRightIn" delay={300}>
                        <Typography
                            className="print:hidden flex items-center normal-case sm:mb-12"
                            role="button"
                            color="inherit"
                            onClick={() => {
                                store.dispatch(navbarToggle())
                                setloading(true)
                                navigate(-1)
                            }}
                        >
                            <Icon className="text-20">
                                arrow_back
                            </Icon>
                            <span className="mx-4">Go Back</span>
                        </Typography>
                    </FuseAnimate>
                </div>
            }
            content={
                <div className="flex items-center justify-center w-full">
                    {loading ? (
                        <FuseLoading />
                    ) : (
                        <div id="print-invoice" className="w-[300px] h-[600px] shadow-md bg-white px-10 py-20">
                            <Typography className="font-semibold text-center">
                                ** BUSINESS CLASSO **
                            </Typography>

                            <Divider className="my-10" />

                            <Typography className="text-sm font-medium mt-10">
                                {dayjs(data?.created_at).format('DD-MM-YYYY HH:mm A')}
                            </Typography>

                            <Typography className="mt-5 text-sm font-medium">
                                Invoice No: #{data?.invoice_no}
                            </Typography>

                            {data?.payment_method && (
                                <Typography className="mt-5 text-sm font-medium">
                                    Payment Info: {data?.payment_method}
                                </Typography>
                            )}

                            {invoice_type != "purchase" && (
                                <React.Fragment>
                                    <Typography className="font-medium mt-5 text-sm">Bill To:</Typography>
                                    {invoice_type == "quick-sell" ? (
                                        <Typography className="font-medium capitalize text-sm">
                                            Name: {data?.customer?.name}
                                        </Typography>
                                    ) : (
                                        <Typography className="font-medium capitalize text-sm">
                                            Name: {data?.buyer?.name}
                                        </Typography>
                                    )}
                                </React.Fragment>
                            )}

                            <Divider className="my-10" />

                            <div>
                                <table className="w-full">
                                    <tr>
                                        <td>
                                            <Typography className="text-sm font-medium">
                                                Item
                                            </Typography>
                                        </td>
                                        <td align="center">
                                            <Typography className="text-sm font-medium">
                                                Qty
                                            </Typography>
                                        </td>
                                        <td align="center">
                                            <Typography className="text-sm font-medium">
                                                Price
                                            </Typography>
                                        </td>
                                        <td align="center">
                                            <Typography className="text-sm font-medium">
                                                Amt
                                            </Typography>
                                        </td>
                                    </tr>
                                    <tbody>
                                        {products?.map((product, index) => {
                                            const productName = invoice_type == "quick-sell" ? product?.product_name : product?.product?.name
                                            const quantity = invoice_type == "purchase" ? product?.qty_stock : invoice_type == "quick-sell" ? product?.qty : product?.total_qty
                                            const priceKey = invoice_type == "purchase" ? product?.purchase_price : invoice_type == "quick-sell" ? product?.price : product?.per_product_price

                                            const taxAmount = (product?.tax_value || 0) * quantity
                                            let subTotal = 0
                                            if (product?.tax_type == 'inclusive') {
                                                const price = parseFloat(priceKey) + parseFloat(product?.tax_value || 0)
                                                subTotal = quantity * price
                                            } else {
                                                const price = calculateExclusivePrice((parseFloat(priceKey)), (parseFloat(product?.tax)))
                                                subTotal = quantity * price
                                            }

                                            return (
                                                <tr key={index}>
                                                    <td className="w-[30%]">
                                                        <Typography className="text-sm">
                                                            {productName}
                                                        </Typography>
                                                    </td>
                                                    <td align="center">
                                                        <Typography className="text-sm">
                                                            {quantity}
                                                        </Typography>
                                                    </td>
                                                    <td align="center">
                                                        <Typography className="text-sm">
                                                            {currency} {(parseFloat(priceKey))?.toFixed(2)}
                                                        </Typography>
                                                        <Typography className="text-[8px] text-gray-600 italic">
                                                            {(parseFloat(taxAmount))?.toFixed(2) || 0}@GST{(parseFloat(product?.tax || 0))?.toFixed(2) || 0}%
                                                        </Typography>
                                                    </td>
                                                    <td align="center">
                                                        <Typography className="text-sm">
                                                            {currency} {(parseFloat(subTotal))?.toFixed(2)}
                                                        </Typography>
                                                        <Typography className="text-[8px] text-gray-600 italic">
                                                            ({(parseFloat(priceKey))?.toFixed(2)}x{quantity}+{taxAmount?.toFixed(2) || 0})
                                                        </Typography>
                                                    </td>
                                                </tr>
                                            )
                                        })}
                                    </tbody>
                                </table>

                                <div className="mt-20 flex justify-end">
                                    <div className="grid gap-5">
                                        <div className="grid grid-cols-2 gap-10">
                                            <Typography className="text-sm font-medium">
                                                Amount:
                                            </Typography>
                                            <Typography className="text-sm font-medium">
                                                {currency} {(parseFloat(totalAmount))?.toFixed(2)}
                                            </Typography>
                                        </div>

                                        {invoice_type != "purchase" && (
                                            <React.Fragment>
                                                {isSameState ? (
                                                    <React.Fragment>
                                                        <div className="grid grid-cols-2 gap-10">
                                                            <Typography className="text-sm font-medium">
                                                                CGST:
                                                            </Typography>
                                                            <Typography className="text-sm font-medium">
                                                                {currency} {(parseFloat(taxAmounts?.cgst || 0))?.toFixed(2)}
                                                            </Typography>
                                                        </div>
                                                        <div className="grid grid-cols-2 gap-10">
                                                            <Typography className="text-sm font-medium">
                                                                SGST:
                                                            </Typography>
                                                            <Typography className="text-sm font-medium">
                                                                {currency} {(parseFloat(taxAmounts?.cgst || 0))?.toFixed(2)}
                                                            </Typography>
                                                        </div>
                                                    </React.Fragment>
                                                ) : (
                                                    <div className="grid grid-cols-2 gap-10">
                                                        <Typography className="text-sm font-medium">
                                                            IGST:
                                                        </Typography>
                                                        <Typography className="text-sm font-medium">
                                                            {currency} {(parseFloat(taxAmounts?.igst || 0))?.toFixed(2)}
                                                        </Typography>
                                                    </div>
                                                )}
                                            </React.Fragment>
                                        )}

                                        {dueAmount > 0 && (
                                            <div className="grid grid-cols-2 gap-10">
                                                <Typography className="text-sm font-medium">
                                                    Due Amount:
                                                </Typography>
                                                <Typography className="text-sm font-medium">
                                                    {currency} {(parseFloat(dueAmount))?.toFixed(2) || 0}
                                                </Typography>
                                            </div>
                                        )}
                                        <div className="grid grid-cols-2 gap-10">
                                            <Typography className="text-sm font-medium">
                                                Net Payable:
                                            </Typography>
                                            <Typography className="text-sm font-medium">
                                                {currency} {(parseFloat(netPayableAmount))?.toFixed(2) || 0}
                                            </Typography>
                                        </div>
                                    </div>
                                </div>

                                {invoice_type == "purchase" ? (
                                    <Divider className="my-20" />
                                ) : (
                                    <React.Fragment>
                                        <Divider className="mt-20 mb-10" />
                                        <div className="text-center">
                                            <Typography className="text-sm font-medium">
                                                Thank you for your order
                                            </Typography>
                                            <Typography className="text-sm font-medium">
                                                Please Visit Again
                                            </Typography>
                                        </div>
                                        <Divider className="mt-10 mb-20" />
                                    </React.Fragment>
                                )}

                                <div className="text-center">
                                    <Typography className="text-sm font-medium">
                                        Shastri Circle, Udaipur, Rajasthan,
                                    </Typography>
                                    <Typography className="mt-5 text-sm font-medium">
                                        313001
                                    </Typography>
                                    <Typography className="mt-5 text-sm font-medium">
                                        Phone: 3485903534
                                    </Typography>
                                    <Typography className="mt-5 text-sm font-medium">
                                        Email: businessclasso@gmail.com
                                    </Typography>
                                    <Typography className="mt-5 text-sm font-medium">
                                        Website: www.businessclasso.com
                                    </Typography>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            }
        />
    )
}

export default ThermalInvoice