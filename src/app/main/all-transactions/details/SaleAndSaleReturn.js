import dayjs from "dayjs"
import { Typography, Table, TableHead, TableCell, TableRow, TableBody } from "@mui/material"

function SaleAndSaleReturn({ t, user, data }) {
    const isSameState = data?.supply_state == user?.data?.selected_store?.state

    return (
        <div className="p-20">
            <div className="mt-20 grid md:grid-cols-2 gap-10">
                <div>
                    <Typography className="font-medium mt-5 text-[14px]">
                        {t("INVOICENUMBER")} : <span className="font-semibold">#{data?.invoice_no}</span>
                    </Typography>
                    <Typography className="font-medium mt-5 text-[14px]">
                        {t("DATE")} : <span className="font-semibold">{dayjs(data?.created_at).format("DD-MM-YYYY HH:mm A")}</span>
                    </Typography>
                    <Typography className="font-medium mt-5 text-[14px]">
                        {t("SELLPAID")} : <span className="font-semibold">{user?.data?.selected_store?.currency_data?.symbol} {(parseFloat(data?.sale_paid))?.toFixed(2) || 0}</span>
                    </Typography>
                    <Typography className="font-medium mt-5 text-[14px]">
                        {t("PAYMENTSTATUS")} : <span className="font-semibold">{data?.payment_status}</span>
                    </Typography>
                </div>
                <div>
                    <Typography className="font-medium mt-5 text-[14px]">
                        {t("PAYMENTMETHOD")} : <span className="font-semibold">{data?.payment_method}</span>
                    </Typography>
                    <Typography className="font-medium mt-5 text-[14px]">
                        {t("CUSTOMERNAME")} : <span className="font-semibold">{data?.customer_name}</span>
                    </Typography>
                    {data?.delivery_address && (
                        <Typography className="font-medium mt-5 text-[14px]">
                            {t("DELIVERYADDRESS")} : <span className="font-semibold">{data?.delivery_address}</span>
                        </Typography>
                    )}
                </div>
            </div>

            <div className="mt-24">
                <Table>
                    <TableHead className="bg-[aliceblue]">
                        <TableRow>
                            <TableCell> {t("ITEMS")} </TableCell>
                            <TableCell align="center">{t("QUANTITY")}</TableCell>
                            <TableCell align="center">{t("PRICE")}</TableCell>
                            <TableCell align="center">{t("TAXPERCENT")}</TableCell>
                            {isSameState ? (
                                <React.Fragment>
                                    <TableCell align="center">
                                        {t("CGST")} {user?.data?.selected_store?.currency_data?.symbol}
                                    </TableCell>
                                    <TableCell align="center">
                                        {t("SGST")} {user?.data?.selected_store?.currency_data?.symbol}
                                    </TableCell>
                                </React.Fragment>
                            ) : (
                                <TableCell align="center">
                                    {t("IGST")} {user?.data?.selected_store?.currency_data?.symbol}
                                </TableCell>
                            )}
                            <TableCell align="center"> {t("TAXTYPE")} </TableCell>
                            <TableCell align="center"> {t("SUBTOTAL")} </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {data?.saleitem?.map((product, index) => {
                            const taxAmount = (product?.tax_value || 0) * product?.qty
                            const igst = (product?.tax_value || 0)
                            let sgst, cgst
                            if (igst?.toFixed(2) % 2 != 0) {
                                sgst = Math.ceil(igst / 2 * 100) / 100
                                cgst = Math.floor(igst / 2 * 100) / 100
                            } else {
                                sgst = cgst = igst / 2
                            }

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
                                                {(parseFloat(sgst))?.toFixed(2) || 0}
                                            </TableCell>
                                            <TableCell align="center">
                                                {(parseFloat(cgst))?.toFixed(2) || 0}
                                            </TableCell>
                                        </React.Fragment>
                                    ) : (
                                        <TableCell align="center">
                                            {(parseFloat(igst))?.toFixed(2) || 0}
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
                            {t("NOTES")}:
                        </Typography>
                        <Typography className="font-medium mt-5">
                            {data?.remark || ""}
                        </Typography>
                    </div>
                    <div className="text-end">
                        <Typography className="font-semibold">
                            {t("TOTAL")}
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