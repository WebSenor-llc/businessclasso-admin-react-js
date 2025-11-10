import React, { useState } from "react";
import hasActionPermission from "src/utils/hasActionPermission";
import AppConfig from "src/utils/appConfig";
import { Button, TextField } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import { useNavigate } from "react-router-dom"

const cols = [
    {
        id: "supplier.name",
        align: "left",
        disablePadding: false,
        label: "Supplier Name",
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
        id: "purchaseitem[0]product.name",
        align: "left",
        disablePadding: false,
        label: "Product Name",
        sort: false,
        showInFilter: true,
        vendorStore: true,
        product_field: true,
      },
      {
        id: "purchase_total",
        align: "left",
        disablePadding: false,
        label: "Purchase Total",
        sort: false,
        showInFilter: true,
      },
      {
        id: "purchase_paid",
        align: "left",
        disablePadding: false,
        label: "Paid Total",
        sort: false,
        showInFilter: true,
        color: "green"
      },
      {
        id: "purchase_due",
        align: "left",
        disablePadding: false,
        label: "Due Amount",
        sort: false,
        showInFilter: true,
        color: "red"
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
        id: "delivery_status",
        align: "left",
        disablePadding: false,
        label: "Delivery Status",
        sort: false,
        showInFilter: true,
      },
      {
        id: "date",
        align: "left",
        disablePadding: false,
        label: "Purchase Date",
        sort: false,
        showInFilter: true,
      },
      {
        id: "action",
        align: "center",
        disablePadding: false,
        label: "Action",
        sort: false,
        isAction: true,
        showInFilter: false,
      },
];

function SettledPurchaseList({ t, user, allPermissions }) {
    const navigate = useNavigate()
    const [tableData, setTableData] = useState(null);
    const [refreshTable, setRefreshTable] = useState(false)
    const [searchedValue, setSearchedValue] = useState('')
    const [debounceTimeout, setDebounceTimeout] = useState(null);

    function pageEditProps(rowData) {
        navigate("/apps/manage-purchase/form/" + rowData?.id);
    }

    function viewTransaction(rowData) {
        navigate(`/apps/purchase/transaction-history/${rowData?.id}`)
    }

    function handlePurchaseReturn(rowData) {
        navigate("/apps/purchase-return/form/" + rowData?.id);
    }

    function paymentAndReceipts(rowData) {
        navigate('/apps/purchase/payment-and-receipts/form/' + rowData?.id)
    }

    const onGetTableData = (childData) => {
        setTableData(childData);
    };

    const handleSearchPurchase = (e) => {
        if (debounceTimeout) {
            clearTimeout(debounceTimeout)
        }
        setDebounceTimeout(
            setTimeout(() => {
                setSearchedValue(e.target.value)
                setRefreshTable(true)
            }, 1000)
        )
    }

    function handleDownloadInvoice(rowData) {
        const splitted = AppConfig.apiUrl.split("/admin");
        window.open(splitted[0] + '/purchase-invoice/' + rowData?.id)
    }

    function handleViewInvoice(rowData) {
        navigate("/apps/invoice/purchase/" + rowData?.id, {
            state: { data: rowData, products: rowData?.purchaseitem }
        })
    }

    return (
        <React.Fragment>
            <div className="flex items-center gap-10 p-10 justify-center">
                <TextField
                    label={t("SEARCHPURCHASE")}
                    type="text"
                    variant="outlined"
                    className="w-full"
                    onChange={handleSearchPurchase}
                />
            </div>

            <ListTable
                propsFilter={true}
                isCheckbox={true}
                cols={cols}
                onGetTableData={onGetTableData}
                resource={"purchase?status=Complete&store_id=" + user?.data?.selected_store?.id}
                advanceSearch={searchedValue}
                isRefresh={refreshTable}
                resetRefresh={setRefreshTable}
                editRoleAction={
                    hasActionPermission("accounting_purchase_update", allPermissions) ? (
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
                downloadInvoice={
                    hasActionPermission("accounting_purchase_invoice_download", allPermissions) ? (
                        <Button
                            size="small"
                            color="secondary"
                            variant="contained"
                            className="ml-3"
                            onGetProps={handleDownloadInvoice}
                        >
                            {t("DOWNLOADINVOICE")}
                        </Button>
                    ) : ""
                }
                purchaseReturnAction={
                    hasActionPermission("accounting_purchase_return", allPermissions) ? (
                        <React.Fragment>
                            <Button
                                size="small"
                                variant="contained"
                                color="secondary"
                                onGetProps={handlePurchaseReturn}
                            >
                                {t("RETURN")}
                            </Button>
                        </React.Fragment>
                    ) : ""
                }
                viewInvoice={
                    hasActionPermission("accounting_purchase_view_invoice", allPermissions) ? (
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
        </React.Fragment>
    )
}

export default SettledPurchaseList