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

const cols = [
    {
        id: "customer.name",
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
    const navigate = useNavigate()
    const { user } = store.getState()
    const [permission, setPermission] = useState(false)
    const [tableData, setTableData] = useState(null)
    const [refreshTable, setRefreshTable] = useState(false)
    const [searchedValue, setSearchedValue] = useState('')
    const [debounceTimeout, setDebounceTimeout] = useState(null);
    const allPermissions = useSelector(({ auth }) => auth.permissions)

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
        window.open(AppConfig.apiUrl + '/quick-sell-invoice/' + rowData?.id)
    }

    function generateEWayBill(rowData) {
        window.open(AppConfig.e_waybill_url)
    }

    function generateEInvoice(rowData) {
        window.open(AppConfig.e_invoice_url)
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
                    title={"Quick Sell"}
                    navigateBack={() => navigate(-1)}
                    action="/apps/quick-sale/form"
                    checkPermission={checkPermission}
                    visibleButton={permission}
                    permission={'accounting_add_quick_sell'}
                    download={true}
                    downloadData={tableData?.data?.data}
                    columns={["customer.name", "invoice_no", "payment_method", "payment_status", "sale_total", "sale_paid", "sale_due", "created_at"]}
                    downloadPdf={true}
                />
            }
            content={
                <div className="px-6">
                    <div className="flex items-center gap-10 p-10 justify-center">
                        <TextField
                            label="Search Sell"
                            type="text"
                            variant="outlined"
                            className="w-full"
                            onChange={handleSearchSale}
                        />
                    </div>

                    <ListTable
                        propsFilter={true}
                        isCheckbox={false}
                        cols={cols}
                        onGetTableData={onGetTableData}
                        resource={"quick-sale?store_id=" + user?.data?.selected_store?.id}
                        advanceSearch={searchedValue}
                        isRefresh={refreshTable}
                        resetRefresh={setRefreshTable}
                        // editRoleAction={
                        //     hasActionPermission("accounting_quick_sell_return", allPermissions) ? (
                        //         <Button
                        //             size="small"
                        //             color="secondary"
                        //             variant="contained"
                        //             onGetProps={pageEditProps}
                        //         >
                        //             Return
                        //         </Button>
                        //     ) : ""
                        // }
                        downloadInvoice={
                            hasActionPermission("accounting_quick_sell_download_invoice", allPermissions) ? (
                                <Button
                                    size="small"
                                    color="secondary"
                                    variant="contained"
                                    className="ml-3"
                                    onGetProps={handleDownloadInvoice}
                                >
                                    Download Invoice
                                </Button>
                            ) : ""
                        }
                        generateEWayBill={
                            hasActionPermission("accounting_quick_sell_generate_e_invoice", allPermissions) ? (
                                <Button
                                    size="small"
                                    color="secondary"
                                    variant="contained"
                                    onGetProps={generateEWayBill}
                                >
                                    Generate E Way Bill
                                </Button>
                            ) : ""
                        }
                        generateEInvoice={
                            hasActionPermission("accounting_quick_sell_generate_e_waybill", allPermissions) ? (
                                <Button
                                    size="small"
                                    color="secondary"
                                    variant="contained"
                                    onGetProps={generateEInvoice}
                                >
                                    Generate E Invoice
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