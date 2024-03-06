import FuseLoading from "@fuse/core/FuseLoading"
import FusePageCarded from "@fuse/core/FusePageCarded"
import store from "app/store/index"
import { useEffect, useState } from "react"
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader"
import apiService from "src/app/services/apiService/apiService"
import { useNavigate } from "react-router-dom";
import { Typography } from "@mui/material"
import dayjs from "dayjs"
import clsx from "clsx"
import { Button } from "@mui/material"
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs"
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { useTranslation } from "react-i18next"

const bold = ['Gross Revenue', 'Total Net Revenue', 'Gross Profit', 'Expenses', 'Earnings Before Interest & Taxes', 'Earnings Before Taxes', 'Net Earnings']

function ProfitAndLoss() {
    const { t } = useTranslation("financial")
    const navigate = useNavigate()
    const { user } = store.getState()
    const [loading, setLoading] = useState(false)
    const [showFilters, setShowFilters] = useState(false)
    const [fromDate, setFromDate] = useState(null)
    const [toDate, setToDate] = useState(null)
    const [profitAndLoss, setProfitAndLoss] = useState([])
    const currentDate = dayjs();
    const isBeforeApril = currentDate.month() < 3;
    const financialYearStart = isBeforeApril ? currentDate.year() - 1 : currentDate.year();
    const financialYearEnd = financialYearStart + '-' + (financialYearStart + 1).toString().slice(2);
    const previousFinancialYearStart = financialYearStart - 1;
    const previousFinancialYearEnd = previousFinancialYearStart + '-' + (previousFinancialYearStart + 1).toString().slice(2);

    const getProfitAndLossData = (filterType) => {
        setLoading(true)
        let query = ''
        if (filterType == 'apply' && fromDate && toDate) {
            query = `from_date=${dayjs(fromDate).format("YYYY-MM-DD")}&to_date=${dayjs(toDate).format("YYYY-MM-DD")}`
        } else {
            query = ''
        }
        apiService.getProfitAndLoss(
            user?.data?.selected_store?.id, query).then(res => {
                if (res?.code == 200) {
                    setProfitAndLoss(res?.data)
                }
            }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    useEffect(() => {
        if (!fromDate && !toDate) {
            getProfitAndLossData()
        }
    }, [])

    function handleViewLedgerDetails(item) {
        if (bold.includes(item?.title)) {
            return
        } else {
            if (item?.key || item?.key_two) {
                navigate(`/apps/all-transactions/list/${item?.key}`, {
                    state: { data: item }
                })
            }
        }
    }

    function handleClearFilters() {
        setFromDate(null)
        setToDate(null)
        getProfitAndLossData()
    }

    function downloadPDF() {
        const input = document.getElementById('pdf-content');
        html2canvas(input)
            .then((canvas) => {
                const pdf = new jsPDF('p', 'pt', 'a4');
                const imgData = canvas.toDataURL('image/png');

                const contentWidth = canvas.width;
                const contentHeight = canvas.height;

                const pageHeight = (contentWidth / 592.28) * 841.89;
                let leftHeight = contentHeight;
                let position = 0;

                const imgWidth = 595.28;
                const imgHeight = (contentHeight / contentWidth) * imgWidth;

                pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
                leftHeight -= pageHeight;

                while (leftHeight > 0) {
                    position = leftHeight - contentHeight;
                    pdf.addPage();
                    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
                    leftHeight -= pageHeight;
                }

                pdf.save('profit_loss_statement.pdf');
            })
            .catch((error) => {
                console.log(error);
            });
    }

    return (
        <FusePageCarded
            header={
                <CommonListHeader
                    title={t("PROFITANDLOSS")}
                    disabled={Boolean(loading)}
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
                                    onClick={() => getProfitAndLossData('apply')}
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

                        <div className="w-full overscroll-scroll mt-20" id="pdf-content">
                            <table className="w-full">
                                <thead className="bg-[#132e57]">
                                    <tr align="left">
                                        <th className="px-10 pt-10">
                                            <Typography className="text-2xl font-semibold" color="white">
                                                {user?.data?.selected_store?.business_name}
                                            </Typography>
                                        </th>
                                        <th className="px-10"></th>
                                        <th className="px-10"></th>
                                    </tr>
                                    <tr align="left">
                                        <th className="px-10">
                                            <Typography className="text-lg font-semibold" color="white">
                                                {t("PROFITANDLOSSSTATMENT")}
                                            </Typography>
                                        </th>
                                        <th className="px-10"></th>
                                        <th className="px-10"></th>
                                    </tr>
                                    <tr align="left">
                                        <th className="px-10">
                                            <Typography className="font-medium" color="white">
                                                {user?.data?.selected_store?.currency_data?.name} ({user?.data?.selected_store?.currency_data?.symbol})
                                            </Typography>
                                        </th>
                                        <th className="px-10"></th>
                                        <th className="px-10"></th>
                                    </tr>
                                    <tr align="right">
                                        <th className="px-10"></th>
                                        <th className="px-10 pb-10">
                                            <Typography className="text-lg font-semibold" color="white">
                                                {previousFinancialYearEnd}
                                            </Typography>
                                        </th>
                                        <th className="px-10 pb-10">
                                            <Typography className="text-lg font-semibold" color="white">
                                                {financialYearEnd}
                                            </Typography>
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {profitAndLoss?.map((item, index) => {
                                        return (
                                            <tr key={index}>
                                                <td className="p-10" style={{ border: '1px solid' }}>
                                                    <Typography
                                                        className={
                                                            clsx("text-lg",
                                                                bold.includes(item?.title) ? 'font-bold' : 'font-medium cursor-pointer',
                                                            )}
                                                        onClick={() => handleViewLedgerDetails(item)}
                                                    >
                                                        {item?.title}
                                                        {item?.sub?.length > 0 && (
                                                            item?.sub?.map((el, key) => (
                                                                <Typography
                                                                    key={key}
                                                                    className="pl-10 mt-5 cursor-pointer"
                                                                    onClick={() => handleViewLedgerDetails(el)}
                                                                >
                                                                    {key + 1}) {el?.title}
                                                                </Typography>
                                                            ))
                                                        )}
                                                    </Typography>
                                                </td>
                                                <td className="p-10" style={{ border: '1px solid' }} align="right">
                                                    <Typography
                                                        className={
                                                            clsx("text-lg",
                                                                bold.includes(item?.title) ? "font-bold" : "font-medium"
                                                            )
                                                        }
                                                    >
                                                        {item?.prev_amount || 0}
                                                    </Typography>
                                                    {item?.sub?.length > 0 && (
                                                        item?.sub?.map((el, key) => (
                                                            <Typography
                                                                key={key}
                                                                className="text-lg font-medium mt-5"
                                                            >
                                                                {el?.prev_amount || 0}
                                                            </Typography>
                                                        ))
                                                    )}
                                                </td>
                                                <td className="p-10" style={{ border: '1px solid' }} align="right">
                                                    <Typography className={
                                                        clsx("text-lg",
                                                            bold.includes(item?.title) ? "font-bold" : "font-medium"
                                                        )
                                                    }>
                                                        {item?.amount || 0}
                                                    </Typography>
                                                    {item?.sub?.length > 0 && (
                                                        item?.sub?.map((el, key) => (
                                                            <Typography
                                                                key={key}
                                                                className="text-lg font-medium mt-5"
                                                            >
                                                                {el?.amount || 0}
                                                            </Typography>
                                                        ))
                                                    )}
                                                </td>
                                            </tr>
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

export default ProfitAndLoss