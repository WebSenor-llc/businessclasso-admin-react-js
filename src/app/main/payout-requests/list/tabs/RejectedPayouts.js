import React, { useState } from "react"
import ListTable from "app/shared-components/table/ListTable";

const cols = [
    {
        id: "user.name",
        align: "left",
        disablePadding: false,
        label: "User Name",
        sort: false,
        showInFilter: true,
        showBusinessName: true
    },
    {
        id: "user.role_name",
        align: "left",
        disablePadding: false,
        label: "User Role",
        sort: false,
        showInFilter: true,
    },
    {
        id: "user.mobile",
        align: "left",
        disablePadding: false,
        label: "Mobile",
        sort: false,
        showInFilter: true,
    },
    {
        id: "user.wallet_balance",
        align: "left",
        disablePadding: false,
        label: "Wallet Balance",
        sort: false,
        showInFilter: true,
    },
    {
        id: "amount",
        align: "left",
        disablePadding: false,
        label: "Requested Amount",
        sort: false,
        showInFilter: true,
    },
    {
        id: "reason",
        align: "left",
        disablePadding: false,
        label: "Rejected Reason",
        sort: false,
        showInFilter: true,
    },
    {
        id: "created_at",
        align: "left",
        disablePadding: false,
        label: "Created At",
        sort: false,
        showInFilter: true,
        showTime: true,
    },
]

function RejectedPayouts() {
    const [tableData, setTableData] = useState(null);

    const onGetTableData = (childData) => {
        setTableData(childData);
    };

    return (
        <ListTable
            propsFilter={true}
            isCheckbox={false}
            cols={cols}
            onGetTableData={onGetTableData}
            resource={"payout?status=Rejected"}
        />
    )
}

export default RejectedPayouts