import ListTable from "app/shared-components/table/ListTable"
import store from "app/store/index";
import { useState } from "react";
import { useNavigate } from "react-router-dom"
import { Button } from "@mui/material"
import { useSelector } from "react-redux";
import hasActionPermission from "src/utils/hasActionPermission";

const cols = [
    {
        id: "id",
        align: "left",
        disablePadding: false,
        label: "Sale Request Id",
        sort: false,
        showInFilter: true,
    },
    {
        id: "user.name",
        align: "left",
        disablePadding: false,
        label: "Customer Name",
        sort: false,
        showInFilter: true,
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
        id: "type",
        align: "left",
        disablePadding: false,
        label: "Type",
        sort: false,
        showInFilter: true,
    },
    {
        id: "created_at",
        align: "left",
        disablePadding: false,
        label: "Date",
        sort: false,
        showInFilter: true,
        isSellRequest: true,
    },
    {
        id: "action",
        align: "left",
        disablePadding: false,
        label: "Action",
        sort: false,
        isAction: true,
        showInFilter: false,
    },
]

function DraftSell({ t }) {
    const navigate = useNavigate()
    const { user } = store.getState()
    const [tableData, setTableData] = useState(null);
    const [permission, setPermission] = useState(false);
    const allPermissions = useSelector(({ auth }) => auth.permissions);

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    function pageEditProps(rowData) {
        navigate("/apps/quick-sale/form/" + rowData?.quotation_id,
            rowData?.user_info == 1 ? {
                state: {
                    requested_customer: rowData?.user,
                    sellRequestData: rowData
                }
            } : '')
    }

    const onGetTableData = (childData) => {
        setTableData(childData);
    };

    return (
        <div>
            <ListTable
                propsFilter={true}
                isCheckbox={true}
                cols={cols}
                onGetTableData={onGetTableData}
                resource={`stores-sell-request?status=Draft&store_id=${user?.data?.selected_store?.id}`}
                editRoleAction={
                    hasActionPermission("bcp_update_sell_request", allPermissions) ? (
                        <Button
                            size="small"
                            variant="contained"
                            color="secondary"
                            onGetProps={pageEditProps}
                        >
                            {t("EDIT")}
                        </Button>
                    ) : ""
                }
            />
        </div>
    )
}

export default DraftSell