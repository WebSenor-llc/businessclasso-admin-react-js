import dayjs from "dayjs"
import store from "app/store/index"
import React, { useEffect, useState } from "react"
import FusePageCarded from "@fuse/core/FusePageCarded"
import { useNavigate, useLocation } from "react-router-dom"
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader"
import { calculateExclusivePrice } from "src/utils/calculateGSTPrice"
import { Card, CardContent, Typography, Table, TableHead, TableCell, TableRow, TableBody } from "@mui/material"
import AppConfig from "src/utils/appConfig"
import FuseLoading from "@fuse/core/FuseLoading"

function ViewSellInvoice() {
    const navigate = useNavigate()
    const location = useLocation()
    const { user } = store.getState()
    const [loading, setloading] = useState(false)
    const { data, products } = location?.state || {}
    const [dueAmount, setDueAmount] = useState(0)
    const [totalAmount, setTotalAmount] = useState(0)
    const isSameState = data?.supply_state == user?.data?.selected_store?.state

    useEffect(() => {
        if (products?.length) {
            let total = 0
            products?.forEach(product => {
                let subTotal = 0
                if (product?.tax_type == "exclusive") {
                    const price = calculateExclusivePrice(parseFloat(product?.per_product_price), product?.tax)
                    subTotal = product?.total_qty * price
                    total += subTotal
                } else {
                    const price = parseFloat(product?.per_product_price) + parseFloat(product?.tax_value || 0)
                    subTotal = price * product?.total_qty
                    total += subTotal
                }
            })
            const due = parseFloat(total) - parseFloat(data?.sale_paid)
            setDueAmount(due)
            setTotalAmount(total)
        }
    }, [])

    function downloadInvoice() {
        window.open(AppConfig.apiUrl + 'sale-invoice/' + data?.id)
    }

    function handlePrintInvoice() {
        navigate("/apps/sell/print-invoice", {
            state: { data, products }
        })
    }

    return (
        <FusePageCarded
            classes={{
                content: "flex",
                contentCard: "overflow-hidden",
                header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
            }}
            header={
                <CommonListHeader
                    title={"Sell Invoice"}
                    navigateBack={() => {
                        navigate(-1)
                        setloading(true)
                    }}
                    hideActionIcon
                    popupAction={downloadInvoice}
                    printInvoice={handlePrintInvoice}
                    popupActionTitle={"Download Invoice"}
                />
            }
            content={
                <Card className="md:w-[80%] w-auto px-10 mx-auto shadow-0">
                    {loading ? (
                        <FuseLoading />
                    ) : (
                        <CardContent className="p-20 print:p-0">
                            <Typography className="text-[18px] font-medium">
                                Invoice No: #{data?.invoice_no}
                            </Typography>
                            <Typography className="mt-5" color="text.secondary">
                                {dayjs(data?.created_at).format('DD-MM-YYYY HH:mm A')}
                            </Typography>

                            <div className="mt-20">
                                <Table className="simple">
                                    <TableHead>
                                        <TableRow>
                                            <TableCell>PRODUCT NAME</TableCell>
                                            <TableCell align="center">ADDITIONAL PRODUCT INFORMATION</TableCell>
                                            <TableCell align="center">HSN CODE</TableCell>
                                            <TableCell align="center">PRICE</TableCell>
                                            <TableCell align="center">QUANTITY</TableCell>
                                            <TableCell align="center">TAX (%)</TableCell>
                                            {isSameState ? (
                                                <React.Fragment>
                                                    <TableCell align="center">
                                                        CGST {user?.data?.selected_store?.currency_data?.symbol}
                                                    </TableCell>
                                                    <TableCell align="center">
                                                        SGST {user?.data?.selected_store?.currency_data?.symbol}
                                                    </TableCell>
                                                </React.Fragment>
                                            ) : (
                                                <TableCell align="center">
                                                    IGST {user?.data?.selected_store?.currency_data?.symbol}
                                                </TableCell>
                                            )}
                                            <TableCell align="center">SUB TOTAL</TableCell>
                                        </TableRow>
                                    </TableHead>

                                    <TableBody>
                                        {products?.map((product, index) => {
                                            const taxAmount = (product?.tax_value || 0) * product?.total_qty
                                            const cgst = (product?.tax_value || 0) / 2
                                            const igst = (product?.tax_value || 0)
                                            let subTotal = 0
                                            if (product?.tax_type == 'exclusive') {
                                                const price = calculateExclusivePrice(parseFloat(product?.per_product_price), product?.tax)
                                                subTotal = product?.total_qty * price
                                            } else {
                                                const price = parseFloat(product?.per_product_price) + parseFloat(product?.tax_value || 0)
                                                subTotal = price * product?.total_qty
                                            }

                                            return (
                                                <TableRow key={index}>
                                                    <TableCell>
                                                        <Typography variant="subtitle1">
                                                            {product?.product?.name}
                                                        </Typography>
                                                    </TableCell>
                                                    <TableCell>
                                                        <Typography align="center">
                                                            {product?.product?.short_name || "--"}
                                                        </Typography>
                                                    </TableCell>
                                                    <TableCell>
                                                        <Typography align="center">
                                                            {product?.product?.hsn_code || "--"}
                                                        </Typography>
                                                    </TableCell>
                                                    <TableCell align="center">
                                                        {user?.data?.selected_store?.currency_data?.symbol} {(parseFloat(product?.per_product_price))?.toFixed(2) || (parseFloat(product?.price))?.toFixed(2)}
                                                    </TableCell>
                                                    <TableCell align="center">
                                                        {product?.total_qty}
                                                    </TableCell>
                                                    <TableCell align="center">
                                                        {user?.data?.selected_store?.currency_data?.symbol} {taxAmount?.toFixed(2) || 0} @GST {(parseFloat(product?.tax || 0))?.toFixed(2) || 0}%
                                                    </TableCell>
                                                    {isSameState ? (
                                                        <React.Fragment>
                                                            <TableCell align="center">
                                                                {(parseFloat(cgst))?.toFixed(3) || 0}
                                                            </TableCell>
                                                            <TableCell align="center">
                                                                {(parseFloat(cgst))?.toFixed(3) || 0}
                                                            </TableCell>
                                                        </React.Fragment>
                                                    ) : (
                                                        <TableCell align="center">
                                                            {(parseFloat(igst))?.toFixed(3) || 0}
                                                        </TableCell>
                                                    )}
                                                    <TableCell align="center">
                                                        <Typography>
                                                            {user?.data?.selected_store?.currency_data?.symbol} {(parseFloat(subTotal))?.toFixed(2)}
                                                        </Typography>
                                                        <Typography className="mt-2 italic text-sm">
                                                            ({user?.data?.selected_store?.currency_data?.symbol} {(parseFloat(product?.per_product_price))?.toFixed(2) || (parseFloat(product?.price))?.toFixed(2)} x {product?.total_qty} + {taxAmount?.toFixed(2) || 0})
                                                        </Typography>
                                                    </TableCell>
                                                </TableRow>
                                            )
                                        })}
                                    </TableBody>
                                </Table>

                                <div className="grid md:grid-cols-2 mt-32 gap-20">
                                    <div>
                                        <Typography className="font-medium" color="text.secondary">
                                            Payment Info.
                                        </Typography>
                                        <Typography className="font-normal mt-5" color="text.secondary">
                                            {data?.payment_method}
                                        </Typography>
                                    </div>

                                    <Table className="simple">
                                        <TableBody>
                                            <TableRow>
                                                <TableCell>
                                                    <Typography
                                                        className="font-normal"
                                                        color="text.secondary"
                                                    >
                                                        TOTAL AMOUNT
                                                    </Typography>
                                                </TableCell>
                                                <TableCell align="right">
                                                    <Typography
                                                        className="font-normal"
                                                        color="text.secondary"
                                                    >
                                                        {user?.data?.selected_store?.currency_data?.symbol}  {(parseFloat(totalAmount))?.toFixed(2)}
                                                    </Typography>
                                                </TableCell>
                                            </TableRow>
                                            <TableRow>
                                                <TableCell>
                                                    <Typography
                                                        className="font-normal"
                                                        color="text.secondary"
                                                    >
                                                        RECEIVED AMOUNT
                                                    </Typography>
                                                </TableCell>
                                                <TableCell align="right">
                                                    <Typography
                                                        className="font-normal"
                                                        color="text.secondary"
                                                    >
                                                        {user?.data?.selected_store?.currency_data?.symbol}  {(parseFloat(data?.sale_paid))?.toFixed(2)}
                                                    </Typography>
                                                </TableCell>
                                            </TableRow>
                                            <TableRow>
                                                <TableCell>
                                                    <Typography
                                                        className="font-normal"
                                                        color="text.secondary"
                                                    >
                                                        DUE AMOUNT
                                                    </Typography>
                                                </TableCell>
                                                <TableCell align="right">
                                                    <Typography
                                                        className="font-normal"
                                                        color="text.secondary"
                                                    >
                                                        {user?.data?.selected_store?.currency_data?.symbol}  {(parseFloat(dueAmount))?.toFixed(2)}
                                                    </Typography>
                                                </TableCell>
                                            </TableRow>
                                        </TableBody>
                                    </Table>
                                </div>
                            </div>
                        </CardContent>
                    )}
                </Card>
            }
        />
    )
}

export default ViewSellInvoice