import { useState } from "react";
import ListTable from "app/shared-components/table/ListTable";
import { Button } from "@mui/material"
import { useNavigate } from "react-router-dom"
import hasActionPermission from "src/utils/hasActionPermission";

const cols = [
    {
        id: "customer_name",
        align: "left",
        disablePadding: false,
        label: "Customer Name",
        sort: false,
        showInFilter: true,
    },
    {
        id: "invoice_no",
        align: "left",
        disablePadding: false,
        label: "Invoice Number",
        sort: false,
        showInFilter: true,
    },
    {
        id: "saleitem[0]product.name",
        align: "left",
        disablePadding: false,
        label: "Product Name",
        sort: false,
        showInFilter: true,
        vendorStore: true,
        product_field: true
    },
    {
        id: "payment_method",
        align: "left",
        disablePadding: false,
        label: "Payment Method",
        sort: false,
        showInFilter: true,
    },
    {
        id: "payment_status",
        align: "left",
        disablePadding: false,
        label: "Payment Status",
        sort: false,
        showInFilter: true,
    },
    {
        id: "sale_total",
        align: "left",
        disablePadding: false,
        label: "Sell Total",
        sort: false,
        showInFilter: true,
    },
    {
        id: "sale_paid",
        align: "left",
        disablePadding: false,
        label: "Sell Paid",
        sort: false,
        showInFilter: true,
    },
    {
        id: "sale_due",
        align: "left",
        disablePadding: false,
        label: "Sell Due",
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
];

function UnsettledPurchaseList({ t, user, allPermissions }) {
    const navigate = useNavigate()
    const [tableData, setTableData] = useState(null);

    const onGetTableData = (childData) => {
        setTableData(childData);
    }

    function handleCreatePurchase(rowData) {
        navigate("/apps/settle-purchase/form/" + rowData?.id, { state: { sold_id: rowData?.id } })
    }

    return (
        <ListTable
            propsFilter={true}
            isCheckbox={true}
            cols={cols}
            onGetTableData={onGetTableData}
            resource={"vendor/unsettled-purchase?store_id=" + user?.data?.selected_store?.id}
            isCompletedSell
            createPurchase={
                hasActionPermission("partner_settle_purchase", allPermissions) ? (
                    <Button
                        size="small"
                        color="secondary"
                        variant="contained"
                        onGetProps={handleCreatePurchase}
                    >
                        {t("SETTLEPURCHASE")}
                    </Button>
                ) : ""
            }
        />
    )
}

export default UnsettledPurchaseList