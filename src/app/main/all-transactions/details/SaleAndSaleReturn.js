import dayjs from "dayjs"
import { Typography, Table, TableHead, TableCell, TableRow, TableBody } from "@mui/material"

function SaleAndSaleReturn({ user, data }) {
    const isSameState = data?.supply_state == user?.data?.selected_store?.state

    return (
        <div className="p-20">
            <div className="mt-20 grid md:grid-cols-2 gap-10">
                <div>
                    <Typography className="font-medium mt-5 text-[14px]">
                        Invoice Number : <span className="font-semibold">#{data?.invoice_no}</span>
                    </Typography>
                    <Typography className="font-medium mt-5 text-[14px]">
                        Date : <span className="font-semibold">{dayjs(data?.created_at).format("DD-MM-YYYY HH:mm A")}</span>
                    </Typography>
                    <Typography className="font-medium mt-5 text-[14px]">
                        Sell Paid : <span className="font-semibold">{user?.data?.selected_store?.currency_data?.symbol} {(parseFloat(data?.sale_paid))?.toFixed(2) || 0}</span>
                    </Typography>
                    <Typography className="font-medium mt-5 text-[14px]">
                        Payment Status : <span className="font-semibold">{data?.payment_status}</span>
                    </Typography>
                </div>
                <div>
                    <Typography className="font-medium mt-5 text-[14px]">
                        Payment Method : <span className="font-semibold">{data?.payment_method}</span>
                    </Typography>
                    <Typography className="font-medium mt-5 text-[14px]">
                        Customer Name : <span className="font-semibold">{data?.customer_name}</span>
                    </Typography>
                    {data?.delivery_address && (
                        <Typography className="font-medium mt-5 text-[14px]">
                            Delivery Address : <span className="font-semibold">{data?.delivery_address}</span>
                        </Typography>
                    )}
                </div>
            </div>

            <div className="mt-24">
                <Table>
                    <TableHead className="bg-[aliceblue]">
                        <TableRow>
                            <TableCell>ITEMS</TableCell>
                            <TableCell align="center">QUANTITY</TableCell>
                            <TableCell align="center">PRICE</TableCell>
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
                            <TableCell align="center">TAX TYPE</TableCell>
                            <TableCell align="center">SUB TOTAL</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {data?.saleitem?.map((product, index) => {
                            const taxAmount = (product?.tax_value || 0) * product?.qty
                            const cgst = (product?.tax_value || 0) / 2
                            const igst = (product?.tax_value || 0)
                            let subTotal = 0
                            if (!product?.tax_type || product?.tax_type == "inclusive") {
                                const price = parseFloat(product?.per_product_price) + (parseFloat(product?.tax_value) || 0)
                                subTotal = price * product?.qty
                            } else {
                                subTotal = product?.per_product_price * product?.qty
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
                                            {product?.qty}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Typography align="center">
                                            {user?.data?.selected_store?.currency_data.symbol} {(parseFloat(product?.per_product_price))?.toFixed(2)}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Typography align="center">
                                            {user?.data?.selected_store?.currency_data?.symbol} {taxAmount?.toFixed(2) || 0} @GST {(parseFloat(product?.tax || 0))?.toFixed(2) || 0}%
                                        </Typography>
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
                                    <TableCell>
                                        <Typography align="center" className="capitalize">
                                            {product?.tax_type || "--"}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Typography align="center" className="capitalize">
                                            {user?.data?.selected_store?.currency_data.symbol} {(parseFloat(subTotal))?.toFixed(2)}
                                        </Typography>
                                        <Typography align="center" className="mt-2 italic text-sm">
                                            ({user?.data?.selected_store?.currency_data?.symbol} {(parseFloat(product?.per_product_price))?.toFixed(2)} x {product?.qty} + {taxAmount?.toFixed(2) || 0})
                                        </Typography>
                                    </TableCell>
                                </TableRow>
                            )
                        })}
                    </TableBody>
                </Table>
            </div>

            <div className="mt-24">
                <div className="md:flex justify-between gap-10">
                    <div>
                        <Typography className="font-semibold">
                            NOTES:
                        </Typography>
                        <Typography className="font-medium mt-5">
                            {data?.remark || ""}
                        </Typography>
                    </div>
                    <div className="text-end">
                        <Typography className="font-semibold">
                            TOTAL
                        </Typography>
                        <Typography className="font-medium mt-5 text-[22px]">
                            {user?.data?.selected_store?.currency_data?.symbol} {(parseFloat(data?.sale_total))?.toFixed(2)}
                        </Typography>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SaleAndSaleReturn