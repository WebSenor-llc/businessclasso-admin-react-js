import FuseLoading from "@fuse/core/FuseLoading"
import FusePageCarded from "@fuse/core/FusePageCarded"
import { Button, Typography } from "@mui/material"
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers"
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs"
import { DemoContainer } from "@mui/x-date-pickers/internals/demo"
import store from "app/store/index"
import dayjs from "dayjs"
import React, { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader"
import apiService from "src/app/services/apiService/apiService"
import numberToWords from "src/utils/numberToWords"

function BalanceSheet() {
    const navigate = useNavigate()
    const { user } = store.getState()
    const [loading, setLoading] = useState(false)
    const [balanceSheet, setBalanceSheet] = useState([])
    const [assetsTotal, setAssetsTotal] = useState(null)
    const [liabilityTotal, setLiabilityTotal] = useState(null)
    const [showFilters, setShowFilters] = useState(false)
    const [fromDate, setFromDate] = useState(null)
    const [toDate, setToDate] = useState(null)
    const [date, setDate] = useState(dayjs().format("DD MMMM YYYY"))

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
                let liability_total = { amount: 0, prev_amount: 0 }
                let assets_total = { amount: 0, prev_amount: 0 }
                res?.data?.[0]?.sub?.map(el => {
                    liability_total.amount += Number(el?.amount)
                    liability_total.prev_amount += Number(el?.prev_amount)
                })
                res?.data?.[1]?.sub?.map(el => {
                    assets_total.amount += Number(el?.amount)
                    assets_total.prev_amount += Number(el?.prev_amount)
                })
                setAssetsTotal(assets_total)
                setLiabilityTotal(liability_total)
                setBalanceSheet(res?.data)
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
        let ledger_type
        ledger_type = data?.title.replace(/[\s-()]/g, '_')
        navigate("/apps/all-transactions/list/" + ledger_type?.toLowerCase())
    }

    return (
        <FusePageCarded
            header={
                <CommonListHeader
                    title="Balance Sheet"
                    navigateBack={() => navigate(-1)}
                />
            }
            content={
                loading ? (
                    <FuseLoading />
                ) : (
                    <div className="p-16 sm:p-24">
                        {showFilters && (
                            <div className="flex items-center gap-20 mb-10">
                                <LocalizationProvider dateAdapter={AdapterDayjs}>
                                    <DemoContainer components={["DatePicker", "DatePicker"]}>
                                        <DatePicker
                                            className="w-full"
                                            format="DD-MM-YYYY"
                                            label="From Date"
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
                                            label="To Date"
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
                                    Hide Filters
                                </Button>
                                <Button
                                    color="secondary"
                                    variant="contained"
                                    disabled={Boolean(!fromDate) || Boolean(!toDate)}
                                    onClick={handleClearFilters}
                                >
                                    Reset
                                </Button>
                                <Button
                                    color="secondary"
                                    variant="contained"
                                    disabled={Boolean(!fromDate) || Boolean(!toDate)}
                                    onClick={() => getBalanceSheetData('apply')}
                                >
                                    Apply
                                </Button>
                            </div>
                        ) : (
                            <Button
                                color="secondary"
                                variant="outlined"
                                onClick={() => setShowFilters(true)}
                            >
                                Show Filters
                            </Button>
                        )}

                        <div className="w-full overflow-scroll mt-20">
                            <table className="w-full">
                                <thead>
                                    <tr align="center">
                                        <th className="p-20" colSpan={4} style={{ border: '1px solid' }}>
                                            <Typography className="font-bold md:text-[40px] text-2xl">Balance Sheet</Typography>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td
                                            colSpan={2}
                                            className="p-20 font-medium text-lg"
                                            style={{ border: '1px solid' }}>
                                            Name of the company:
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
                                            Balance sheet as at:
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
                                            Rupees in words:
                                        </td>
                                        <td
                                            colSpan={2}
                                            className="p-20 font-medium text-lg"
                                            style={{ border: '1px solid' }}>
                                            {numberToWords(liabilityTotal?.amount || 0) || "--"}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td
                                            align="center"
                                            className="p-20 font-medium text-lg bg-grey-100"
                                            style={{ border: '1px solid' }}>
                                            Particulars
                                        </td>
                                        <td
                                            align="center"
                                            className="p-20 font-medium text-lg bg-grey-100"
                                            style={{ border: '1px solid' }}>
                                            Figures as at the end of previous reporting period
                                        </td>
                                        <td
                                            align="center"
                                            className="p-20 font-medium text-lg bg-grey-100"
                                            style={{ border: '1px solid' }}>
                                            Figures as at the end of current reporting period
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
                                                    let amount_total = 0
                                                    amount_total += Number(elem?.amount)
                                                    let prev_total = 0
                                                    prev_total += Number(elem?.prev_amount)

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
                                                                        {elem?.prev_amount}
                                                                    </Typography>
                                                                </td>
                                                                <td align="right" className="p-20 font-bold bg-grey-100"
                                                                    style={{ border: '1px solid' }}>
                                                                    <Typography
                                                                        className="font-medium text-lg"
                                                                    >
                                                                        {elem?.amount}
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
                                                                                {child?.prev_amount}
                                                                            </Typography>
                                                                        </td>
                                                                        <td align="right" className="p-20 font-medium pl-5"
                                                                            style={{ border: '1px solid' }}>
                                                                            <Typography
                                                                                className="font-medium text-lg"
                                                                            >
                                                                                {child?.amount}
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
                                                        className="p-20 font-bold"
                                                        style={{ border: '1px solid' }}
                                                    >
                                                        <Typography className="font-bold text-lg">
                                                            Total
                                                        </Typography>
                                                    </td>
                                                    <td
                                                        align="right"
                                                        className="p-20 font-bold"
                                                        style={{ border: '1px solid' }}
                                                    >
                                                        {item?.title?.toLowerCase().includes('assets') ?
                                                            assetsTotal?.prev_amount || 0 : liabilityTotal?.prev_amount || 0
                                                        }
                                                    </td>
                                                    <td
                                                        align="right"
                                                        className="p-20 font-bold"
                                                        style={{ border: '1px solid' }}
                                                    >
                                                        {item?.title?.toLowerCase().includes('assets') ?
                                                            assetsTotal?.amount || 0 : liabilityTotal?.amount || 0
                                                        }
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