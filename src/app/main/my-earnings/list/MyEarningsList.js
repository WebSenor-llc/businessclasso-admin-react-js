import FusePageCarded from "@fuse/core/FusePageCarded";
import ListTable from "app/shared-components/table/ListTable";
import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
//import hasActionPermission from "src/utils/hasActionPermission";

const cols = [
    {
        id: "action_type",
        align: "left",
        isChange:true,
        disablePadding: false,
        label: "Action Type",
        sort: false,
        showInFilter: true,
    },
    {
        id: "amount",
        align: "left",
        disablePadding: false,
        label: "Amount",
        sort: false,
        showInFilter: true,
    },
    {
        id: "remark",
        align: "left",
        disablePadding: false,
        label: "Remark",
        sort: false,
        showInFilter: false,
    },
    {
        id: "status",
        align: "left",
        disablePadding: false,
        label: "Status",
        sort: false,
        showInFilter: true,
    },
    {
        id: "created_at",
        align: "left",
        disablePadding: false,
        label: "Created At",
        sort: false,
        showInFilter: false,
    },
];

function MyEarningsList() {
    const navigate = useNavigate();
    const [permission, setPermission] = useState(false);
    const [tableData, setTableData] = useState(null);
    const allPermissions = useSelector(({ auth }) => auth?.permissions)

    function pageEditProps(rowData) {
        navigate("/apps/update-admin-role/" + rowData.id);
    }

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
                <CommonListHeader
                    title={"My Earnings"}
                    navigateBack={() => { navigate(-1) }}
                    download={true}
                    downloadData={tableData?.data?.data}
                    columns={["action_type", "amount", "remark", "status", "created_at"]}
                    downloadPdf={true}
                />
            }
            content={
                <ListTable
                    propsFilter={true}
                    cols={cols}
                    isCheckbox={false}
                    onGetTableData={onGetTableData}
                    resource={"commission"}
                    actionLength={2}
                />
            }
        />
    )
}

export default MyEarningsList