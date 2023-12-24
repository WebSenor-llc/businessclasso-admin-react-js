import FuseLoading from "@fuse/core/FuseLoading"
import FusePageCarded from "@fuse/core/FusePageCarded"
import store from "app/store/index"
import { useEffect, useState } from "react"
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader"
import apiService from "src/app/services/apiService/apiService"
import formattedTitle from "src/utils/formattedTitle"
import AssetsTable from "./AssetsTable"
import LiabilityTable from "./LiabilityTable"
import jsPDF from "jspdf"
import "jspdf-autotable";
import dayjs from "dayjs"
import { useNavigate } from "react-router-dom"

function BalanceSheet() {
    const navigate = useNavigate()
    const { user } = store.getState()
    const [loading, setLoading] = useState(false)
    const [balanceSheet, setBalanceSheet] = useState(null)
    const [total, setTotal] = useState(null)

    const getBalanceSheetData = () => {
        setLoading(true)
        apiService.getBalanceSheet(user?.data?.selected_store?.id).then(res => {
            if (res?.code == 200) {
                const assets = []
                const liabilities = []
                let totals = { asset: 0, liability: 0 }
                for (const key in res?.data?.assets) {
                    assets.push({ title: formattedTitle(key), amount: res?.data?.assets[key] })
                    totals.asset += res?.data?.assets[key];
                }
                for (const key in res?.data?.liabilities) {
                    liabilities.push({ title: formattedTitle(key), amount: res?.data?.liabilities[key] })
                    totals.liability += res?.data?.liabilities[key];
                }
                setBalanceSheet({ assets, liabilities })
                setTotal(totals)
            }
        }).catch(error => console.log(error)).finally(() => setLoading(false))
    }

    useEffect(() => {
        getBalanceSheetData()
    }, [])

    const downloadPDF = () => {
        let column_header = ["ASSETS", "AMOUNT"];
        let rows = balanceSheet?.assets?.map(asset => [asset?.title, asset?.amount]);
        let liability_header = ["INCOME", "AMOUNT"];
        let liability_rows = balanceSheet?.liabilities?.map(liability => [liability?.title, liability?.amount]);

        var doc = new jsPDF("l");
        doc.setFontSize(20);
        doc.text("Balance Sheet of " + user?.data?.selected_store?.business_name?.toUpperCase(), 15, 20);
        doc.setFontSize(13);
        doc.text("As on " + dayjs().format("DD MMM"), 15, 28);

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
            head: [liability_header],
            body: liability_rows,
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
        doc.save("Balance Sheet" + ".pdf")
    }

    return (
        <FusePageCarded
            header={
                <CommonListHeader
                    title="Balance Sheet"
                    popupAction={downloadPDF}
                    popupActionTitle="Download PDF"
                    disabled={(Boolean(loading) || !balanceSheet)}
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
                            <AssetsTable balanceSheet={balanceSheet} total={total} />
                            <LiabilityTable balanceSheet={balanceSheet} total={total} />
                        </div>
                    </div>
                )
            }
        />
    )
}

export default BalanceSheet