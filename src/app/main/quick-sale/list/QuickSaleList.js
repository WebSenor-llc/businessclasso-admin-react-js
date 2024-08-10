import FusePageCarded from "@fuse/core/FusePageCarded"
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader"
import { useNavigate } from "react-router-dom"
import store from "app/store/index"
import { useEffect, useState } from "react"
import AppConfig from "src/utils/appConfig"
import { TextField, Button } from "@mui/material"
import ListTable from "app/shared-components/table/ListTable"
import { useSelector } from "react-redux"
import hasActionPermission from "src/utils/hasActionPermission"
import { useTranslation } from "react-i18next"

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
        color: "green"
    },
    {
        id: "sale_paid",
        align: "left",
        disablePadding: false,
        label: "Sell Paid",
        sort: false,
        showInFilter: true,
        color: "red"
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
        showTime: true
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

function QuickSaleList() {
    const { t } = useTranslation("manage-sale")
    const navigate = useNavigate()
    const { user } = store.getState()
    const [permission, setPermission] = useState(false)
    const [tableData, setTableData] = useState(null)
    const [refreshTable, setRefreshTable] = useState(false)
    const [searchedValue, setSearchedValue] = useState('')
    const [debounceTimeout, setDebounceTimeout] = useState(null);
    const allPermissions = useSelector(({ auth }) => auth.permissions);

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    function pageEditProps(rowData) {
        navigate("/apps/sale-return/form/" + rowData?.id);
    }

    const onGetTableData = (childData) => {
        setTableData(childData);
    };

    const handleSearchSale = (e) => {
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
        window.open(AppConfig.apiUrl + 'quick-sell-invoice/' + rowData?.id)
    }

    function generateEWayBill(rowData) {
        window.open(AppConfig.e_waybill_url)
    }

    function generateEInvoice(rowData) {
        window.open(AppConfig.e_invoice_url)
    }

    function handleViewInvoice(rowData) {
        navigate("/apps/invoice/quick-sell/" + rowData?.id, {
            state: { data: rowData, products: rowData?.quick_sale_item }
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
                    title={t("QUICKSELL")}
                    navigateBack={() => navigate(-1)}
                    action="/apps/quick-sale/form"
                    checkPermission={checkPermission}
                    visibleButton={permission}
                    permission={"accounting_quick_sell_create"}
                />
            }
            content={
                <div className="px-6">
                    <div className="flex items-center gap-10 p-10 justify-center">
                        <TextField
                            label={t("SEARCHSELL")}
                            type="text"
                            variant="outlined"
                            className="w-full"
                            onChange={handleSearchSale}
                        />
                    </div>

                    <ListTable
                        propsFilter={true}
                        isCheckbox={true}
                        cols={cols}
                        onGetTableData={onGetTableData}
                        resource={"quick-sale?store_id=" + user?.data?.selected_store?.id}
                        advanceSearch={searchedValue}
                        isRefresh={refreshTable}
                        resetRefresh={setRefreshTable}
                        downloadInvoice={
                            hasActionPermission("accounting_download_quick_sell_invoice", allPermissions) ? (
                                <Button
                                    size="small"
                                    color="secondary"
                                    variant="contained"
                                    onGetProps={handleDownloadInvoice}
                                >
                                    {t("DOWNLOADINVOICE")}
                                </Button>
                            ) : ""
                        }
                        viewInvoice={
                            hasActionPermission("accounting_view_quick_sell_invoice", allPermissions) ? (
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
                </div>
            }
        />
    )
}

export default QuickSaleList