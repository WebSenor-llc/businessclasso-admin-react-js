import ListTable from "app/shared-components/table/ListTable"
import store from "app/store/index";
import { useState } from "react";
import { Button } from "@mui/material"
import { useSelector } from "react-redux";
import hasActionPermission from "src/utils/hasActionPermission";
import { useNavigate } from "react-router-dom"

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

function SubmittedSell({ t }) {
    const { user } = store.getState()
    const navigate = useNavigate()
    const [tableData, setTableData] = useState(null);
    const [permission, setPermission] = useState(false);
    const allPermissions = useSelector(({ auth }) => auth.permissions);

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    const onGetTableData = (childData) => {
        setTableData(childData);
    };

    function handleViewInvoice(rowData) {
        navigate("/apps/quotation/invoice/" + rowData?.quotation_id, {
            state: { from: "submitted" }
        })
    }

    return (
        <div>
            <ListTable
                propsFilter={true}
                isCheckbox={true}
                cols={cols}
                onGetTableData={onGetTableData}
                resource={`stores-sell-request?status=Received&store_id=${user?.data?.selected_store?.id}`}
                viewInvoice={
                    hasActionPermission("bcp_view_sell_invoice", allPermissions) ? (
                        <Button
                            size="small"
                            variant="contained"
                            color="secondary"
                            onGetProps={handleViewInvoice}
                        >
                            {t("VIEWINVOICE")}
                        </Button>
                    ) : ""
                }
            />
        </div>
    )
}

export default SubmittedSell