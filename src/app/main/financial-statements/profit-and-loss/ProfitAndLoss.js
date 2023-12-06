import FuseLoading from "@fuse/core/FuseLoading"
import FusePageCarded from "@fuse/core/FusePageCarded"
import { Typography } from "@mui/material"
import store from "app/store/index"
import jsPDF from "jspdf";
import "jspdf-autotable";
import { useEffect, useState } from "react"
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader"
import apiService from "src/app/services/apiService/apiService"
import formattedTitle from "src/utils/formattedTitle"
import ExpenseTable from "./ExpenseTable";
import IncomeTable from "./IncomeTable";
import dayjs from "dayjs";
import { useNavigate } from "react-router-dom";

function ProfitAndLoss() {
    const navigate = useNavigate()
    const { user } = store.getState()
    const [loading, setLoading] = useState(false)
    const [profitAndLoss, setProfitAndLoss] = useState(null)
    const [total, setTotal] = useState(null)
    const [netAmount, setNetAmount] = useState(0)

    const getProfitAndLossData = () => {
        setLoading(true)
        apiService.getProfitAndLoss(user?.data?.selected_store_id).then(res => {
            if (res?.code == 200) {
                const expenses = []
                const income = []
                for (const key in res?.data?.expenses) {
                    if (key != 'expenses') {
                        expenses.push({ title: formattedTitle(key), amount: res?.data?.expenses[key] })
                    }
                }
                for (const key in res?.data?.income) {
                    income.push({ title: formattedTitle(key), amount: res?.data?.income[key] })
                }
                setProfitAndLoss({ expenses, income })
                setTotal({ expense: res?.data?.expenses_total, income: res?.data?.income_total })
                const net_total = parseInt(res?.data?.income_total) - parseInt(res?.data?.expenses_total)
                setNetAmount(net_total)
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    useEffect(() => {
        getProfitAndLossData()
    }, [])

    const downloadPDF = () => {
        let column_header = ["EXPENSES", "AMOUNT"];
        let rows = profitAndLoss?.expenses?.map(expense => [expense?.title, expense?.amount]);
        rows.push(["Expense Total", total?.expense]);
        let income_column_header = ["INCOME", "AMOUNT"];
        let income_rows = profitAndLoss?.income?.map(income => [income?.title, income?.amount]);
        let netProfitRow = [netAmount < 0 ? "Net Loss" : "Net Profit", netAmount];
        var doc = new jsPDF("l");
        doc.setFontSize(20);
        doc.text(user?.data?.selected_store?.business_name?.toUpperCase(), 15, 20);
        doc.setFontSize(13);
        doc.text("Profit and loss statement", 15, 28);
        doc.setFontSize(13);
        doc.text("For the year ended " + dayjs().format("DD MMM"), 15, 34);
        doc.autoTable({
            head: [column_header],
            body: rows,
            startY: 40,
            margin: { top: 40 },
            theme: "grid",
            pageBreak: "auto",
            rowPageBreak: "avoid",
            headStyles: {
                fillColor: "#ffffff",
                textColor: "#333333",
            },
        });
        doc.autoTable({
            head: [income_column_header],
            body: income_rows,
            startY: doc.autoTable.previous.finalY + 10,
            margin: { top: 10 },
            theme: "grid",
            pageBreak: "auto",
            rowPageBreak: "avoid",
            headStyles: {
                fillColor: "#ffffff",
                textColor: "#333333",
            },
        });
        doc.autoTable({
            body: [netProfitRow],
            startY: doc.autoTable.previous.finalY + 10,
            margin: { top: 10 },
            theme: "grid",
            pageBreak: "auto",
            rowPageBreak: "avoid",
            headStyles: {
                fillColor: "#ffffff",
                textColor: "#333333",
            },
        });
        doc.save("Profit and Loss" + ".pdf");
    }

    return (
        <FusePageCarded
            header={
                <CommonListHeader
                    title="Profit & Loss A/C"
                    popupAction={downloadPDF}
                    popupActionTitle="Download PDF"
                    disabled={(Boolean(loading) || !profitAndLoss)}
                    hideActionIcon
                    navigateBack={() => navigate(-1)}
                />
            }
            content={
                loading ? (
                    <FuseLoading />
                ) : (
                    <div className="p-16 sm:p-24 max-w-4xl min-h-[80vh]">
                        <div className="grid gap-32">
                            <ExpenseTable profitAndLoss={profitAndLoss} total={total} />
                            <IncomeTable profitAndLoss={profitAndLoss} total={total} />
                            <table className="simple mt-20">
                                <thead className="border">
                                    <tr className="border-t">
                                        <th>
                                            <Typography className="font-semibold">PROFIT / LOSS</Typography>
                                        </th>
                                        <th>
                                            <Typography className="font-semibold">AMOUNT</Typography>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="border">
                                    <tr>
                                        <td>
                                            <span className="font-medium truncate">
                                                {netAmount < 0 ? "Net Loss" : "Net Profit"}
                                            </span>
                                        </td>
                                        <td>
                                            <span className="font-medium truncate">{netAmount}</span>
                                        </td>
                                    </tr>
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