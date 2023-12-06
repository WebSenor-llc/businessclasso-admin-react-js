import FusePageCarded from "@fuse/core/FusePageCarded";
import ListTable from "app/shared-components/table/ListTable";
import store from "app/store/index";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";

const cols = [
    {
        id: "type",
        align: "left",
        disablePadding: false,
        label: "Type",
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
        id: "remark",
        align: "left",
        disablePadding: false,
        label: "Remark",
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

function AllTransactionsList() {
    const navigate = useNavigate()
    const { user } = store.getState()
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
            classes={{
                content: "flex",
                contentCard: "overflow-hidden",
                header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
            }}
            header={
                <CommonListHeader title={"All Transactions"} navigateBack={() => navigate(-1)} />
            }
            content={
                <div className="px-6">
                    <ListTable
                        propsFilter={true}
                        isCheckbox={false}
                        cols={cols}
                        onGetTableData={onGetTableData}
                        resource={"accounting-transaction-history?store_id=" + user?.data?.selected_store_id}
                        actionLength={2}
                    />
                </div>
            }
        />
    )
}

export default AllTransactionsList