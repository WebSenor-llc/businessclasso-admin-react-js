import FuseLoading from "@fuse/core/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded";
import { Button, TextField, Tooltip } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import store from "app/store/index";
import React, { useEffect, useState } from "react"
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import HistoryIcon from '@mui/icons-material/History';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import { useNavigate } from "react-router-dom";
import hasActionPermission from "src/utils/hasActionPermission";
import { useSelector } from "react-redux";

const cols = [
    {
        id: "invoice_no",
        align: "left",
        disablePadding: false,
        label: "Invoice Number",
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
        id: "per_product_price",
        align: "left",
        disablePadding: false,
        label: "Per Product Price",
        sort: false,
        showInFilter: true,
    },
    {
        id: "qty",
        align: "left",
        disablePadding: false,
        label: "Quantity",
        sort: false,
        showInFilter: true,
    },
    {
        id: "return_status",
        align: "left",
        disablePadding: false,
        label: "Return Status",
        sort: false,
        showInFilter: true,
    },
    {
        id: "return_date",
        align: "left",
        disablePadding: false,
        label: "Return Date",
        sort: false,
        showInFilter: true,
    },
    // {
    //     id: "action",
    //     align: "left",
    //     disablePadding: false,
    //     label: "Action",
    //     sort: false,
    //     isAction: true,
    //     showInFilter: false,
    // },
]

function SaleReturnList() {
    const navigate = useNavigate()
    const { user } = store.getState()
    const [loading, setLoading] = useState(false)
    const [permission, setPermission] = useState(false);
    const [tableData, setTableData] = useState(null);
    const [refreshTable, setRefreshTable] = useState(false)
    const [searchedValue, setSearchedValue] = useState('')
    const [debounceTimeout, setDebounceTimeout] = useState(null);
    const allPermissions = useSelector(({ auth }) => auth.permissions)

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    function pageEditProps(rowData) {
        // navigate("/apps/sale-return/form/" + rowData?.id);
    }

    const onGetTableData = (childData) => {
        setTableData(childData);
    };

    const viewReturnItems = (rowData) => {
        navigate('/apps/sale-return-items/' + rowData?.id)
    }

    const viewTransactionHistory = (rowData) => {
        navigate('/apps/sale/transaction-history/' + rowData?.id)
    }

    const handleSearchSaleReturn = (e) => {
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

    return (
        <FusePageCarded
            classes={{
                content: "flex",
                contentCard: "overflow-hidden",
                header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
            }}
            header={
                <CommonListHeader
                    title={"Sell Return"}
                    navigateBack={() => navigate(-1)}
                    download={true}
                    downloadData={tableData?.data?.data}
                    columns={["invoice_no", "payment_status", "per_product_price", "qty", "return_status", "return_date"]}
                    downloadPdf={true}
                />
            }
            content={
                loading ? (
                    <FuseLoading />
                ) : (
                    <div className="px-6">
                        <div className="flex items-center gap-10 p-10 justify-center">
                            <TextField
                                label="Search Sell Return"
                                type="text"
                                variant="outlined"
                                className="w-full"
                                onChange={handleSearchSaleReturn}
                            />
                        </div>

                        <ListTable
                            propsFilter={true}
                            isCheckbox={false}
                            cols={cols}
                            onGetTableData={onGetTableData}
                            resource={"sale-return-list?store_id=" + user?.data?.selected_store?.id}
                            advanceSearch={searchedValue}
                            isRefresh={refreshTable}
                            resetRefresh={setRefreshTable}
                            actionLength={2}
                            // viewRowData={
                            //     <React.Fragment>
                            //         <Button
                            //             size="small"
                            //             variant="contained"
                            //             color="secondary"
                            //             onGetProps={viewTransactionHistory}
                            //         >
                            //             Transaction History
                            //         </Button>
                            //     </React.Fragment>
                            // }
                            purchaseReturnAction={
                                hasActionPermission("accounting_sell_return_items_read", allPermissions) ? (
                                    <React.Fragment>
                                        <Button
                                            size="small"
                                            variant="contained"
                                            color="secondary"
                                            onGetProps={viewReturnItems}
                                        >
                                            Return Items
                                        </Button>
                                    </React.Fragment>
                                ) : ""
                            }
                        />
                    </div>
                )
            }
        />
    )
}

export default SaleReturnList