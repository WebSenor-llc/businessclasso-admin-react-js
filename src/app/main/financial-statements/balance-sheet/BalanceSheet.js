import FuseLoading from "@fuse/core/FuseLoading"
import FusePageCarded from "@fuse/core/FusePageCarded"
import store from "app/store/index"
import React, { useEffect, useState } from "react"
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader"
import apiService from "src/app/services/apiService/apiService"
import { useNavigate } from "react-router-dom"
import { Typography, Button } from "@mui/material"
import dayjs from "dayjs"
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs"
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import numberToWords from "src/utils/numberToWords"
import { useTranslation } from "react-i18next"

function BalanceSheet() {
    const { t } = useTranslation("financial")
    const navigate = useNavigate()
    const { user } = store.getState()
    const [loading, setLoading] = useState(false)
    const [balanceSheet, setBalanceSheet] = useState([])
    const [showFilters, setShowFilters] = useState(false)
    const [fromDate, setFromDate] = useState(null)
    const [toDate, setToDate] = useState(null)
    const [date, setDate] = useState(dayjs().format("DD MMMM YYYY"))
    const [rupeesInWords, setRupeesInWords] = useState(0)
    const [liabilityTotal, setLiabilityTotal] = useState(0)
    const [assetsTotal, setAssetsTotal] = useState(0)

    function getBalanceSheetData(filterType) {
        setLoading(true)
        let query = ''
        if (filterType == 'apply' && fromDate && toDate) {
            setDate(dayjs(toDate).format("DD MMMM YYYY"))
            query = `from_date=${dayjs(fromDate).format("YYYY-MM-DD")}&to_date=${dayjs(toDate).format("YYYY-MM-DD")}`
        } else {
            query = ''
        }
        apiService.getBalanceSheet(user?.data?.selected_store?.id, query).then(res => {
            if (res?.code == 200) {
                const assetsArr = res?.data?.find(item => item?.title == "ASSETS")
                const liabArr = res?.data?.find(item => item?.title == "EQUITY AND LIABILITIES")
                const net_loss = assetsArr?.sub?.find(item => item?.title == "Net Loss")?.amount
                const net_profit = liabArr?.sub?.find(item => item?.title == "Reserves and Surplus (Net Profit)")?.amount
                setRupeesInWords(net_loss ?? net_profit)
                setBalanceSheet(res?.data)
                setLiabilityTotal(liabArr)
                setAssetsTotal(assetsArr)
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    useEffect(() => {
        if (!fromDate && !toDate) {
            getBalanceSheetData()
        }
    }, [])

    function handleClearFilters() {
        setFromDate(null)
        setToDate(null)
        getBalanceSheetData()
    }

    function handleNavigate(data) {
        navigate(`/apps/all-transactions/list/${data?.key}`, {
            state: { data }
        })
    }

    return (
        <FusePageCarded
            header={
                <CommonListHeader
                    title={t("BALANCESHEET")}
                    navigateBack={() => navigate(-1)}
                />
            }
            content={
                loading ? (
                    <FuseLoading />
                ) : (
                    <div className="p-16 sm:p-24 min-h-[80vh]">
                        {showFilters && (
                            <div className="flex items-center gap-20 mb-10">
                                <LocalizationProvider dateAdapter={AdapterDayjs}>
                                    <DemoContainer components={["DatePicker", "DatePicker"]}>
                                        <DatePicker
                                            className="w-full"
                                            format="DD-MM-YYYY"
                                            label={t("FROMDATE")}
                                            onChange={(date) => {
                                                setFromDate(dayjs(date))
                                                setToDate(null)
                                            }}
                                            value={fromDate ? dayjs(fromDate) : null}
                                        />
                                    </DemoContainer>
                                </LocalizationProvider>

                                <LocalizationProvider dateAdapter={AdapterDayjs}>
                                    <DemoContainer components={["DatePicker", "DatePicker"]}>
                                        <DatePicker
                                            className="w-full"
                                            format="DD-MM-YYYY"
                                            label={t("TODATE")}
                                            minDate={fromDate}
                                            onChange={(date) => setToDate(dayjs(date))}
                                            value={toDate ? dayjs(toDate) : null}
                                        />
                                    </DemoContainer>
                                </LocalizationProvider>
                            </div>
                        )}

                        {showFilters ? (
                            <div className="flex items-center gap-10">
                                <Button
                                    color="secondary"
                                    variant="outlined"
                                    onClick={() => setShowFilters(false)}
                                >
                                    {t("HIDEFILTERS")}
                                </Button>
                                <Button
                                    color="secondary"
                                    variant="contained"
                                    disabled={Boolean(!fromDate) || Boolean(!toDate)}
                                    onClick={handleClearFilters}
                                >
                                    {t("RESET")}
                                </Button>
                                <Button
                                    color="secondary"
                                    variant="contained"
                                    disabled={Boolean(!fromDate) || Boolean(!toDate)}
                                    onClick={() => getBalanceSheetData('apply')}
                                >
                                    {t("APPLY")}
                                </Button>
                            </div>
                        ) : (
                            <Button
                                color="secondary"
                                variant="outlined"
                                onClick={() => setShowFilters(true)}
                            >
                                {t("SHOWFILTERS")}
                            </Button>
                        )}

                        <div className="w-full overflow-scroll mt-20">
                            <table className="w-full">
                                <thead>
                                    <tr align="center">
                                        <th className="p-20" colSpan={4} style={{ border: '1px solid' }}>
                                            <Typography className="font-bold md:text-[40px] text-2xl"> {t("BALANCESHEET")} </Typography>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td
                                            colSpan={2}
                                            className="p-20 font-medium text-lg"
                                            style={{ border: '1px solid' }}>
                                           {t("NAMEOFTHECOMPANY")} :
                                        </td>
                                        <td
                                            colSpan={2}
                                            className="p-20 font-medium text-lg"
                                            style={{ border: '1px solid' }}>
                                            {user?.data?.selected_store?.business_name}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td
                                            colSpan={2}
                                            className="p-20 font-medium text-lg"
                                            style={{ border: '1px solid' }}>
                                            {t("BALANCESHEETASAT")}:
                                        </td>
                                        <td
                                            colSpan={2}
                                            className="p-20 font-medium text-lg"
                                            style={{ border: '1px solid' }}>
                                            {date}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td
                                            colSpan={2}
                                            className="p-20 font-medium text-lg"
                                            style={{ border: '1px solid' }}>
                                            {t("RUPEESINWORDS")}:
                                        </td>
                                        <td
                                            colSpan={2}
                                            className="p-20 font-medium text-lg"
                                            style={{ border: '1px solid' }}>
                                            {numberToWords(rupeesInWords) || "--"}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td
                                            align="center"
                                            className="p-20 font-medium text-lg bg-grey-100"
                                            style={{ border: '1px solid' }}>
                                            {t("PARTICULARS")}
                                        </td>
                                        <td
                                            align="center"
                                            className="p-20 font-medium text-lg bg-grey-100"
                                            style={{ border: '1px solid' }}>
                                            {t("FIGURESPREVIOUS")}
                                        </td>
                                        <td
                                            align="center"
                                            className="p-20 font-medium text-lg bg-grey-100"
                                            style={{ border: '1px solid' }}>
                                            {t("FIGURECURRENT")}
                                        </td>
                                    </tr>

                                    {balanceSheet?.map((item, index) => {
                                        return (
                                            <React.Fragment key={index}>
                                                <tr>
                                                    <td
                                                        colSpan={3}
                                                        className="p-20 font-bold"
                                                        style={{ border: '1px solid' }}
                                                    >
                                                        <Typography className="font-bold md:text-[20px] text-2xl">
                                                            {item?.title}
                                                        </Typography>
                                                    </td>
                                                </tr>
                                                {item?.sub?.map((elem, key) => {
                                                    return (
                                                        <React.Fragment key={key}>
                                                            <tr>
                                                                <td
                                                                    className="p-20 font-bold bg-grey-100"
                                                                    style={{ border: '1px solid' }}
                                                                >
                                                                    <Typography
                                                                        className="font-semibold text-lg"
                                                                    >
                                                                        {elem?.title}
                                                                    </Typography>
                                                                </td>
                                                                <td align="right" className="p-20 font-bold bg-grey-100"
                                                                    style={{ border: '1px solid' }}>
                                                                    <Typography
                                                                        className="font-medium text-lg"
                                                                    >
                                                                        ₹{elem?.prev_amount || 0}
                                                                    </Typography>
                                                                </td>
                                                                <td align="right" className="p-20 font-bold bg-grey-100"
                                                                    style={{ border: '1px solid' }}>
                                                                    <Typography
                                                                        className="font-medium text-lg"
                                                                    >
                                                                        ₹{elem?.amount || 0}
                                                                    </Typography>
                                                                </td>
                                                            </tr>
                                                            {elem?.sub?.map((child, i) => {
                                                                return (
                                                                    <tr key={i}>
                                                                        <td
                                                                            className="p-20 font-medium pl-5"
                                                                            style={{ border: '1px solid' }}
                                                                        >
                                                                            <Typography
                                                                                className="pl-[30px] font-medium text-lg cursor-pointer"
                                                                                onClick={() => handleNavigate({ ...child, ledger_type: elem?.title })}
                                                                            >
                                                                                {i + 1}) {child?.title}
                                                                            </Typography>
                                                                        </td>
                                                                        <td align="right" className="p-20 font-medium pl-5"
                                                                            style={{ border: '1px solid' }}>
                                                                            <Typography
                                                                                className="font-medium text-lg"
                                                                            >
                                                                                ₹{child?.prev_amount || 0}
                                                                            </Typography>
                                                                        </td>
                                                                        <td align="right" className="p-20 font-medium pl-5"
                                                                            style={{ border: '1px solid' }}>
                                                                            <Typography
                                                                                className="font-medium text-lg"
                                                                            >
                                                                                ₹{child?.amount || 0}
                                                                            </Typography>
                                                                        </td>
                                                                    </tr>
                                                                )
                                                            })}
                                                        </React.Fragment>
                                                    )
                                                })}
                                                <tr>
                                                    <td
                                                        className="p-20 font-medium pl-5"
                                                        style={{ border: '1px solid' }}
                                                    >
                                                        <Typography
                                                            className="pl-[30px] font-semibold text-lg cursor-pointer"
                                                        >
                                                            {t("TOTAL")}
                                                        </Typography>
                                                    </td>
                                                    <td align="right" className="p-20 font-medium pl-5"
                                                        style={{ border: '1px solid' }}>
                                                        <Typography
                                                            className="font-semibold text-lg"
                                                        >
                                                            ₹{item?.title == "ASSETS" ? parseFloat(assetsTotal?.prev_amount || 0)?.toFixed(2) : parseFloat(liabilityTotal?.prev_amount || 0).toFixed(2)}
                                                        </Typography>
                                                    </td>
                                                    <td align="right" className="p-20 font-medium pl-5"
                                                        style={{ border: '1px solid' }}>
                                                        <Typography
                                                            className="font-semibold text-lg"
                                                        >
                                                            ₹{item?.title == "ASSETS" ? parseFloat(assetsTotal?.amount || 0)?.toFixed(2) : parseFloat(liabilityTotal?.amount || 0).toFixed(2)}
                                                        </Typography>
                                                    </td>
                                                </tr>
                                            </React.Fragment>
                                        )
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )
            }
        />
    )
}

export default BalanceSheet