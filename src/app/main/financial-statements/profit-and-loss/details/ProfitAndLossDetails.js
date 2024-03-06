import FusePageCarded from "@fuse/core/FusePageCarded"
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader"
import { useNavigate, useParams } from "react-router-dom"
import formattedTitle from "src/utils/formattedTitle"
import ListTable from "app/shared-components/table/ListTable"
import store from "app/store/index"
import { useState } from "react"

const cols = [
    {
        id: "remark",
        align: "left",
        disablePadding: false,
        label: "Remark",
        sort: false,
        showInFilter: true,
    },
    {
        id: "transaction_type",
        align: "left",
        disablePadding: false,
        label: "Transaction Type",
        sort: false,
        showInFilter: true,
    },
    {
        id: "type",
        align: "left",
        disablePadding: false,
        label: "Type",
        sort: false,
        showInFilter: true,
    },
    {
        id: "debit",
        align: "left",
        disablePadding: false,
        label: "Debit",
        sort: false,
        showInFilter: true,
    },
    {
        id: "credit",
        align: "left",
        disablePadding: false,
        label: "Credit",
        sort: false,
        showInFilter: true,
    },
]

function ProfitAndLossDetails() {
    const navigate = useNavigate()
    const { user } = store.getState()
    const { ledger_type } = useParams()
    const [tableData, setTableData] = useState(null);
    const [permission, setPermission] = useState(false);

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    const onGetTableData = (childData) => {
        setTableData(childData);
    };

    return (
        <FusePageCarded
            header={
                <CommonListHeader
                    title={formattedTitle(ledger_type)}
                    navigateBack={() => navigate(-1)}
                />
            }
            content={
                <div className="px-6">
                    <ListTable
                        propsFilter={true}
                        isCheckbox={true}
                        cols={cols}
                        onGetTableData={onGetTableData}
                        isTransactionHistory
                        resource={`vendor/accounting-transaction-history?id=
                        ${user?.data?.selected_store?.id}&transaction=${ledger_type}`}
                    />
                </div>
            }
        />
    )
}

export default ProfitAndLossDetails