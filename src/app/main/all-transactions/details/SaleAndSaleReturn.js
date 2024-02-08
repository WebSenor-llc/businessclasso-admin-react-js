import dayjs from "dayjs"
import { Typography, Divider, Table, TableHead, TableCell, TableRow, TableBody } from "@mui/material"

function SaleAndSaleReturn({ user, data }) {

    return (
        <div className="p-20">
            <Typography className="font-semibold text-[40px]">INVOICE</Typography>
            <Divider className="my-10" />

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
                            <TableCell align="center">TAX</TableCell>
                            <TableCell align="center">TAX TYPE</TableCell>
                            <TableCell align="center">AMOUNT</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {data?.saleitem?.map((product, index) => {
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
                                            {product?.tax} %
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