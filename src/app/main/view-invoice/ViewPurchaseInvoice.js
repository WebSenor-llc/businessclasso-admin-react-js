import dayjs from "dayjs"
import store from "app/store/index"
import { useEffect, useState } from "react"
import FusePageCarded from "@fuse/core/FusePageCarded"
import { useNavigate, useLocation } from "react-router-dom"
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader"
import { calculateExclusivePrice } from "src/utils/calculateGSTPrice"
import { Card, CardContent, Typography, Table, TableHead, TableCell, TableRow, TableBody } from "@mui/material"
import AppConfig from "src/utils/appConfig"
import FuseLoading from "@fuse/core/FuseLoading"

function ViewPurchaseInvoice() {
    const navigate = useNavigate()
    const location = useLocation()
    const { user } = store.getState()
    const [loading, setloading] = useState(false)
    const { data, products } = location?.state || {}
    const [dueAmount, setDueAmount] = useState(0)
    const [totalAmount, setTotalAmount] = useState(0)

    useEffect(() => {
        if (products?.length) {
            let total = 0
            products?.forEach(product => {
                let subTotal = 0
                if (product?.tax_type == 'inclusive') {
                    const price = parseFloat(product?.purchase_price) + parseFloat(product?.tax_value || 0)
                    subTotal = price * product?.qty_stock
                    total += subTotal
                } else {
                    const price = calculateExclusivePrice(parseFloat(product?.purchase_price), product?.tax)
                    subTotal = product?.qty_stock * price
                    total += subTotal
                }
            })
            const due = parseFloat(total) - parseFloat(data?.purchase_paid)
            setDueAmount(due)
            setTotalAmount(total)
        }
    }, [])

    function downloadInvoice() {
        window.open(AppConfig.apiUrl + 'purchase-invoice/' + data?.id)
    }

    function handlePrintInvoice() {
        navigate("/apps/purchase/print-invoice", {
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
                    title={"Purchase Invoice"}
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
                                            <TableCell align="center">SUB TOTAL</TableCell>
                                        </TableRow>
                                    </TableHead>

                                    <TableBody>
                                        {products?.map((product, index) => {
                                            const taxAmount = (product?.tax_value || 0) * product?.qty_stock
                                            let subTotal = 0
                                            if (product?.tax_type == 'inclusive') {
                                                const price = parseFloat(product?.purchase_price) + parseFloat(product?.tax_value || 0)
                                                subTotal = product?.qty_stock * price
                                            } else {
                                                const price = calculateExclusivePrice((parseFloat(product?.purchase_price)), (parseFloat(product?.tax)))
                                                subTotal = product?.qty_stock * price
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
                                                        {user?.data?.selected_store?.currency_data?.symbol} {(parseFloat(product?.purchase_price))?.toFixed(2)}
                                                    </TableCell>
                                                    <TableCell align="center">
                                                        {product?.qty_stock}
                                                    </TableCell>
                                                    <TableCell align="center">
                                                        {user?.data?.selected_store?.currency_data?.symbol} {taxAmount?.toFixed(2) || 0} @GST {(parseFloat(product?.tax || 0))?.toFixed(2) || 0}%
                                                    </TableCell>
                                                    <TableCell align="center">
                                                        <Typography>
                                                            {user?.data?.selected_store?.currency_data?.symbol} {(parseFloat(subTotal))?.toFixed(2)}
                                                        </Typography>
                                                        <Typography className="mt-2 italic text-sm">
                                                            ({user?.data?.selected_store?.currency_data?.symbol} {(parseFloat(product?.purchase_price))?.toFixed(2)} x {product?.qty_stock} + {taxAmount?.toFixed(2) || 0})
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
                                                        {user?.data?.selected_store?.currency_data?.symbol}  {(parseFloat(data?.purchase_paid))?.toFixed(2) || 0}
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
                                                        {user?.data?.selected_store?.currency_data?.symbol}  {(parseFloat(dueAmount))?.toFixed(2) || 0}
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

export default ViewPurchaseInvoice