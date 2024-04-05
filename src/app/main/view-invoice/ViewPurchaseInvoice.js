import dayjs from "dayjs"
import store from "app/store/index"
import { useEffect, useState } from "react"
import FusePageCarded from "@fuse/core/FusePageCarded"
import { useNavigate, useLocation } from "react-router-dom"
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader"
import { calculateExclusivePrice } from "src/utils/calculateGSTPrice"
import { Button, Card, CardContent, Typography, Table, TableHead, TableCell, TableRow, TableBody } from "@mui/material"
import AppConfig from "src/utils/appConfig"
import FuseLoading from "@fuse/core/FuseLoading"
import apiService from "src/app/services/apiService/apiService"
import { useTranslation } from "react-i18next"

function ViewPurchaseInvoice() {
    const { t } = useTranslation("invoice")
    const navigate = useNavigate()
    const location = useLocation()
    const { user } = store.getState()
    const [loading, setloading] = useState(false)
    const { data, products } = location?.state || {}
    const [dueAmount, setDueAmount] = useState(0)
    const [totalAmount, setTotalAmount] = useState(0)
    const [returnItems, setReturnItems] = useState([])
    const currency = user?.data?.selected_store?.currency_data?.symbol

    function calculateAmounts() {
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
    }

    function getReturnItems() {
        setloading(true)
        apiService.getPurchaseReturnItems(data?.id).then(res => {
            if (res?.code == 200) {
                const tempItems = []
                res?.data?.forEach(item => {
                    const pro = item?.product
                    tempItems.push({
                        name: pro?.name,
                        short_name: pro?.short_name,
                        hsn_code: pro?.hsn_code,
                        qty: item?.qty,
                        price: item?.per_product_price,
                        tax: pro?.tax || 0,
                        tax_type: item?.tax_type || "inclusive",
                        tax_value: item?.tax_value || 0,
                        common_identifier: item?.common_identifier,
                        unit: pro?.unit,
                    })
                })
                setReturnItems(tempItems)
            }
        }).catch(error => console.log(error)).finally(() => setloading(false))
    }

    useEffect(() => {
        calculateAmounts()
        getReturnItems()
    }, [])

    function downloadInvoice() {
        window.open(AppConfig.apiUrl + 'purchase-invoice/' + data?.id)
    }

    function downloadReturnInvoice() {
        window.open(AppConfig.apiUrl + "purchase-return-invoice/" + data?.id)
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
                    title={t("PurchaseInvoice")}
                    navigateBack={() => {
                        navigate(-1)
                        setloading(true)
                    }}
                    hideActionIcon
                    popupAction={downloadInvoice}
                    printInvoice={handlePrintInvoice}
                    popupActionTitle={t("DownloadInvoice")}
                />
            }
            content={
                <Card className="w-auto mx-auto shadow-0">
                    {loading ? (
                        <FuseLoading />
                    ) : (
                        <CardContent className="p-20 print:p-0">
                            <Typography className="text-[18px] font-medium">
                                {t("Supplier")}: {data?.supplier?.name}
                            </Typography>
                            <Typography className="mt-5 text-[18px] font-medium">
                                {t("InvoiceNo")}: #{data?.invoice_no}
                            </Typography>
                            <Typography className="mt-5" color="text.secondary">
                                {dayjs(data?.created_at).format('DD-MM-YYYY HH:mm A')}
                            </Typography>

                            <div className="mt-20">
                                <Table className="simple">
                                    <TableHead>
                                        <TableRow>
                                            <TableCell> {t("PRODUCTNAME")} </TableCell>
                                            <TableCell align="center"> {t("ADDITIONALINFO")} </TableCell>
                                            <TableCell align="center"> {t("Unit")} </TableCell>
                                            <TableCell align="center"> {t("HSNCODE")} </TableCell>
                                            <TableCell align="center"> {t("PRICE")} </TableCell>
                                            <TableCell align="center"> {t("QUANTITY")} </TableCell>
                                            <TableCell align="center"> {t("TAX")} </TableCell>
                                            <TableCell align="center"> {t("SUBTOTAL")} </TableCell>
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
                                                        <Typography className="font-medium">
                                                            {product?.product?.name}
                                                        </Typography>
                                                        {product?.common_identifier && (
                                                            <Typography className="text-sm mt-3">
                                                                IMEI / Serial No. {product?.common_identifier}
                                                            </Typography>
                                                        )}
                                                    </TableCell>
                                                    <TableCell>
                                                        <Typography align="center">
                                                            {product?.product?.short_name || "--"}
                                                        </Typography>
                                                    </TableCell>
                                                    <TableCell>
                                                        <Typography align="center">
                                                            {product?.product?.unit?.name || "--"}
                                                        </Typography>
                                                    </TableCell>
                                                    <TableCell>
                                                        <Typography align="center">
                                                            {product?.product?.hsn_code || "--"}
                                                        </Typography>
                                                    </TableCell>
                                                    <TableCell align="center">
                                                        {currency} {(parseFloat(product?.purchase_price))?.toFixed(2)}
                                                    </TableCell>
                                                    <TableCell align="center">
                                                        {product?.qty_stock}
                                                    </TableCell>
                                                    <TableCell align="center">
                                                        {currency} {taxAmount?.toFixed(2) || 0} @GST {(parseFloat(product?.tax || 0))?.toFixed(2) || 0}%
                                                    </TableCell>
                                                    <TableCell align="center">
                                                        <Typography>
                                                            {currency} {(parseFloat(subTotal))?.toFixed(2)}
                                                        </Typography>
                                                        <Typography className="mt-2 italic text-sm">
                                                            ({currency} {(parseFloat(product?.purchase_price))?.toFixed(2)} x {product?.qty_stock} + {taxAmount?.toFixed(2) || 0})
                                                        </Typography>
                                                    </TableCell>
                                                </TableRow>
                                            )
                                        })}
                                    </TableBody>
                                </Table>

                                <div className="grid md:grid-cols-2 mt-32 gap-20">
                                    <div>
                                        <Typography className="font-medium">
                                            {t("PaymentInfo")}
                                        </Typography>
                                        <Typography className="font-normal mt-5">
                                            {data?.payment_method}
                                        </Typography>
                                    </div>

                                    <Table className="simple">
                                        <TableBody>
                                            <TableRow>
                                                <TableCell>
                                                    <Typography
                                                        className="font-normal"
                                                    >
                                                        {t("TOTALAMOUNT")}
                                                    </Typography>
                                                </TableCell>
                                                <TableCell align="right">
                                                    <Typography
                                                        className="font-normal"
                                                    >
                                                        {currency}  {(parseFloat(totalAmount))?.toFixed(2)}
                                                    </Typography>
                                                </TableCell>
                                            </TableRow>
                                            <TableRow>
                                                <TableCell>
                                                    <Typography
                                                        className="font-normal"
                                                    >
                                                        {t("PAIDAMOUNT")}
                                                    </Typography>
                                                </TableCell>
                                                <TableCell align="right">
                                                    <Typography
                                                        className="font-normal"
                                                    >
                                                        {currency}  {(parseFloat(data?.purchase_paid))?.toFixed(2) || 0}
                                                    </Typography>
                                                </TableCell>
                                            </TableRow>
                                            <TableRow>
                                                <TableCell>
                                                    <Typography
                                                        className="font-normal"
                                                    >
                                                        {t("DUEAMOUNT")}
                                                    </Typography>
                                                </TableCell>
                                                <TableCell align="right">
                                                    <Typography
                                                        className="font-normal"
                                                    >
                                                        {currency}  {(parseFloat(dueAmount))?.toFixed(2) || 0}
                                                    </Typography>
                                                </TableCell>
                                            </TableRow>
                                        </TableBody>
                                    </Table>
                                </div>

                                {returnItems?.length > 0 && (
                                    <div className="mt-28">
                                        <div className="flex items-center gap-20">
                                            <Typography className="text-lg font-medium">
                                                {t("RETURNITEMS")}
                                            </Typography>
                                            <Button
                                                size="small"
                                                color="secondary"
                                                variant="contained"
                                                onClick={downloadReturnInvoice}
                                            >
                                                {t("DONWLOADINVOICE")}
                                            </Button>
                                        </div>

                                        <Table className="simple mt-10">
                                            <TableHead>
                                                <TableRow>
                                                    <TableCell> {t("PRODUCTNAME")} </TableCell>
                                                    <TableCell align="center"> {t("ADDITIONALINFO")} </TableCell>
                                                    <TableCell align="center"> {t("Unit")} </TableCell>
                                                    <TableCell align="center"> {t("HSNCODE")} </TableCell>
                                                    <TableCell align="center"> {t("PRICE")} </TableCell>
                                                    <TableCell align="center"> {t("QUANTITY")} </TableCell>
                                                    <TableCell align="center"> {t("TAX")} </TableCell>
                                                    <TableCell align="center"> {t("SUBTOTAL")} </TableCell>
                                                </TableRow>
                                            </TableHead>
                                            <TableBody>
                                                {returnItems?.map((product, index) => {
                                                    const taxAmount = (product?.tax_value || 0) * product?.qty
                                                    let subTotal = 0
                                                    if (product?.tax_type == "inclusive") {
                                                        const price = parseFloat(product?.price) + parseFloat(product?.tax_value || 0)
                                                        subTotal = product?.qty * price
                                                    } else {
                                                        const price = calculateExclusivePrice((parseFloat(product?.price)), (parseFloat(product?.tax)))
                                                        subTotal = product?.qty * price
                                                    }

                                                    return (
                                                        <TableRow key={index}>
                                                            <TableCell>
                                                                <Typography className="font-medium">
                                                                    {product?.name}
                                                                </Typography>
                                                                {product?.common_identifier && (
                                                                    <Typography className="text-sm mt-3">
                                                                        IMEI / Serial No. {product?.common_identifier}
                                                                    </Typography>
                                                                )}
                                                            </TableCell>
                                                            <TableCell align="center">
                                                                {product?.short_name || "--"}
                                                            </TableCell>
                                                            <TableCell align="center">
                                                                {product?.unit?.name || "--"}
                                                            </TableCell>
                                                            <TableCell align="center">
                                                                {product?.hsn_code || "--"}
                                                            </TableCell>
                                                            <TableCell align="center">
                                                                {currency} {(parseFloat(product?.price))?.toFixed(2)}
                                                            </TableCell>
                                                            <TableCell align="center">
                                                                {product?.qty}
                                                            </TableCell>
                                                            <TableCell align="center">
                                                                {currency} {taxAmount?.toFixed(2) || 0} @GST {(parseFloat(product?.tax || 0))?.toFixed(2) || 0}%
                                                            </TableCell>
                                                            <TableCell align="center">
                                                                <Typography>
                                                                    {currency} {(parseFloat(subTotal))?.toFixed(2)}
                                                                </Typography>
                                                                <Typography className="mt-2 italic text-sm">
                                                                    ({currency} {(parseFloat(product?.price))?.toFixed(2)} x {product?.qty} + {taxAmount?.toFixed(2) || 0})
                                                                </Typography>
                                                            </TableCell>
                                                        </TableRow>
                                                    )
                                                })}
                                            </TableBody>
                                        </Table>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    )}
                </Card>
            }
        />
    )
}

export default ViewPurchaseInvoice