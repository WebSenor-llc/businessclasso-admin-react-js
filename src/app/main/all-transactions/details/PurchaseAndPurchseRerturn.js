import dayjs from "dayjs"
import { Typography, Table, TableHead, TableCell, TableRow, TableBody } from "@mui/material"

function PurchaseAndPurchseRerturn({ t, user, data }) {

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
                        {t("PURCHASEPAID")} : <span className="font-semibold">{user?.data?.selected_store?.currency_data?.symbol} {(parseFloat(data?.purchase_paid))?.toFixed(2) || 0}</span>
                    </Typography>
                </div>
                <div>
                    <Typography className="font-medium mt-5 text-[14px]">
                        {t("PAYMENTSTATUS")} : <span className="font-semibold">{data?.payment_status}</span>
                    </Typography>
                    <Typography className="font-medium mt-5 text-[14px]">
                        {t("PAYMENTMETHOD")} : <span className="font-semibold">{data?.payment_method}</span>
                    </Typography>
                </div>
            </div>

            <div className="mt-24">
                <Table>
                    <TableHead className="bg-[aliceblue]">
                        <TableRow>
                            <TableCell>{t("ITEMS")}</TableCell>
                            <TableCell align="center"> {t("QUANTITY")} </TableCell>
                            <TableCell align="center"> {t("PRICE")} </TableCell>
                            <TableCell align="center"> {t("TAXPERCENT")} </TableCell>
                            <TableCell align="center"> {t("TAXTYPE")} </TableCell>
                            <TableCell align="center"> {t("SUBTOTAL")} </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {data?.purchaseitem?.map((product, index) => {
                            const taxAmount = (product?.tax_value || 0) * product?.qty
                            let subTotal = 0
                            if (!product?.tax_type || product?.tax_type == "inclusive") {
                                const price = parseFloat(product?.purchase_price) + (parseFloat(product?.tax_value) || 0)
                                subTotal = price * product?.qty
                            } else {
                                subTotal = product?.purchase_price * product?.qty
                            }

                            return (
                                <TableRow key={index}>
                                    <TableCell>
                                        <Typography variant="subtitle1">
                                            {product?.products?.name}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Typography align="center">
                                            {product?.qty}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Typography align="center">
                                            {user?.data?.selected_store?.currency_data.symbol} {(parseFloat(product?.purchase_price))?.toFixed(2)}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Typography align="center">
                                            {user?.data?.selected_store?.currency_data?.symbol} {taxAmount?.toFixed(2) || 0} @GST {(parseFloat(product?.tax || 0))?.toFixed(2) || 0}%
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Typography align="center" className="capitalize">
                                            {product?.tax_type}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Typography align="center" className="capitalize">
                                            {user?.data?.selected_store?.currency_data.symbol} {(parseFloat(subTotal))?.toFixed(2)}
                                        </Typography>
                                        <Typography align="center" className="mt-2 italic text-sm">
                                            ({user?.data?.selected_store?.currency_data?.symbol} {(parseFloat(product?.purchase_price))?.toFixed(2)} x {product?.qty} + {taxAmount?.toFixed(2) || 0})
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
                            {user?.data?.selected_store?.currency_data?.symbol} {(parseFloat(data?.purchase_total))?.toFixed(2)}
                        </Typography>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PurchaseAndPurchseRerturn