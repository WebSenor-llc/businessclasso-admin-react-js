import ListTable from "app/shared-components/table/ListTable";
import store from "app/store/index";
import { useState } from "react";
import AppConfig from "src/utils/appConfig";
import { Button } from "@mui/material"
import { useNavigate } from "react-router-dom"
import { useSelector } from "react-redux";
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
        label: "Sale Total",
        sort: false,
        showInFilter: true,
    },
    {
        id: "sale_paid",
        align: "left",
        disablePadding: false,
        label: "Sale Paid",
        sort: false,
        showInFilter: true,
        color: "green",
    },
    {
        id: "sale_due",
        align: "left",
        disablePadding: false,
        label: "Sale Due",
        sort: false,
        showInFilter: true,
        color: "red",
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

function CompletedSell({ t }) {
    const navigate = useNavigate()
    const { user } = store.getState()
    const [tableData, setTableData] = useState(null);
    const [permission, setPermission] = useState(false);
    const allPermissions = useSelector(({ auth }) => auth.permissions);

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    const onGetTableData = (childData) => {
        setTableData(childData);
    }

    function pageEditProps(rowData) {
        navigate("/apps/sale-return/form/" + rowData?.id);
    }

    function handleDownloadInvoice(rowData) {
            const splitted = AppConfig.apiUrl.split("/admin");
            window.open(splitted[0] + '/sale-invoice/' + rowData?.id)
    }

    function generateEWayBill(rowData) {
        window.open(AppConfig.e_waybill_url)
    }

    function generateEInvoice(rowData) {
        window.open(AppConfig.e_invoice_url)
    }

    function handleCreatePurchase(rowData) {
        navigate("/apps/settle-purchase/form/" + rowData?.id, { state: { sold_id: rowData?.id } })
    }

    function handleViewInvoice(rowData) {
        navigate("/apps/invoice/sell/" + rowData?.id, {
            state: { data: rowData, products: rowData?.saleitem }
        })
    }

    return (
        <ListTable
            propsFilter={true}
            isCheckbox={true}
            cols={cols}
            onGetTableData={onGetTableData}
            resource={"sale?status=Complete&store_id=" + user?.data?.selected_store?.id}
            isCompletedSell
            saleReturn={
                    <Button
                        size="small"
                        color="secondary"
                        variant="contained"
                        onGetProps={pageEditProps}
                    >
                        {t("RETURN")}
                    </Button>
            }
            downloadInvoice={
                    <Button
                        size="small"
                        color="secondary"
                        variant="contained"
                        className="ml-3"
                        onGetProps={handleDownloadInvoice}
                    >
                        {t("DOWNLOADINVOICE")}
                    </Button>
            }
            viewInvoice={
                    <Button
                        size="small"
                        variant="contained"
                        color="secondary"
                        onGetProps={handleViewInvoice}
                    >
                        {t("VIEWINVOICE")}
                    </Button>
            }
        />
    )
}

export default CompletedSell