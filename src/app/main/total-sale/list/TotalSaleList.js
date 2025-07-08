import FusePageCarded from "@fuse/core/FusePageCarded";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import store from "app/store/index";
import AppConfig from "src/utils/appConfig";
import { useSelector } from "react-redux";
import ListTable from "app/shared-components/table/ListTable";
import { Button } from "@mui/material"
import hasActionPermission from "src/utils/hasActionPermission";
import { useTranslation } from "react-i18next";

const cols = [
    {
        id: "buyer.name",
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

function TotalSaleList() {
    const { t } = useTranslation("manage-sale")
    const navigate = useNavigate();
    const { user } = store.getState()
    const [tableData, setTableData] = useState(null);
    const [permission, setPermission] = useState(false);
    const allPermissions = useSelector(({ auth }) => auth.permissions)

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
        window.open(AppConfig.apiUrl + '/sale-invoice/' + rowData?.id)
    }

    function generateEWayBill(rowData) {
        window.open(AppConfig.e_waybill_url)
    }

    function generateEInvoice(rowData) {
        window.open(AppConfig.e_invoice_url)
    }

    function handleViewInvoice(rowData) {
        navigate("/apps/invoice/sell/" + rowData?.id, {
            state: { data: rowData, products: rowData?.saleitem }
        })
    }

    return (
        <FusePageCarded
            classes={{
                content: "flex",
                contentCard: "overflow-hidden",
                header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
            }}
            header={
                <CommonListHeader
                    title={t("ACCOUNTINGSELL")}
                    navigateBack={() => navigate(-1)}
                    action="/apps/vendor-to-vendor-sale/form"
                    checkPermission={checkPermission}
                    visibleButton={permission}
                    permission={'accounting_sell_create'}
                    download={true}
                    downloadData={tableData?.data?.data}
                    columns={["buyer.name", "invoice_no", "payment_method", "payment_status", "sale_total", "sale_paid", "sale_due", "created_at"]}
                    downloadPdf={true}
                />
            }
            content={
                <ListTable
                    propsFilter={true}
                    isCheckbox={false}
                    cols={cols}
                    onGetTableData={onGetTableData}
                    resource={"sale?status=Complete&store_id=" + user?.data?.selected_store?.id}
                    saleReturn={
                        hasActionPermission("accounting_sell_return", allPermissions) ? (
                            <Button
                                size="small"
                                color="secondary"
                                variant="contained"
                                onGetProps={pageEditProps}
                            >
                                {t("RETURN")}
                            </Button>
                        ) : ""
                    }
                    downloadInvoice={
                        hasActionPermission("accounting_sell_download_invoice", allPermissions) ? (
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
                    viewInvoice={
                        hasActionPermission("accounting_sell_view_invoice", allPermissions) ? (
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
                    generateEWayBill={
                        hasActionPermission("accounting_generate_e_way_bill", allPermissions) ? (
                            <Button
                                size="small"
                                color="secondary"
                                variant="contained"
                                onGetProps={generateEWayBill}
                            >
                                {t("GENERATEEWAYBILL")}
                            </Button>
                        ) : ""
                    }
                    generateEInvoice={
                        hasActionPermission("accounting_generate_e_invoice", allPermissions) ? (
                            <Button
                                size="small"
                                color="secondary"
                                variant="contained"
                                onGetProps={generateEInvoice}
                            >
                                {t("GENERATEEINVOICE")}
                            </Button>
                        ) : ""
                    }
                />
            }
        />
    )
}

export default TotalSaleList