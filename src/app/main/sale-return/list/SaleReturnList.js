import FuseLoading from "@fuse/core/FuseLoading";
import FusePageCarded from "@fuse/core/FusePageCarded";
import { Button, TextField, } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import store from "app/store/index";
import React, { useEffect, useState } from "react"
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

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
        id: "total_amount",
        align: "left",
        disablePadding: false,
        label: "Total Amount",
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
        id: "created_at",
        align: "left",
        disablePadding: false,
        label: "Created At",
        sort: false,
        showInFilter: true,
    },
]

function SaleReturnList() {
    const { t } = useTranslation("manage-sale")
    const navigate = useNavigate()
    const { user } = store.getState()
    const [loading, setLoading] = useState(false)
    const [permission, setPermission] = useState(false);
    const [tableData, setTableData] = useState(null);
    const [refreshTable, setRefreshTable] = useState(false)
    const [searchedValue, setSearchedValue] = useState('')
    const [debounceTimeout, setDebounceTimeout] = useState(null);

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
                    title={t("SELLRETURN")}
                    navigateBack={() => navigate(-1)}
                />
            }
            content={
                loading ? (
                    <FuseLoading />
                ) : (
                    <div className="px-6">
                        <div className="flex items-center gap-10 p-10 justify-center">
                            <TextField
                                label={t("SEARCHSELLRETURN")}
                                type="text"
                                variant="outlined"
                                className="w-full"
                                onChange={handleSearchSaleReturn}
                            />
                        </div>

                        <ListTable
                            propsFilter={true}
                            isCheckbox={true}
                            cols={cols}
                            onGetTableData={onGetTableData}
                            resource={"vendor/sale-return-list?store_id=" + user?.data?.selected_store?.id}
                            advanceSearch={searchedValue}
                            isRefresh={refreshTable}
                            resetRefresh={setRefreshTable}
                            actionLength={2}
                            purchaseReturnAction={
                                <React.Fragment>
                                    <Button
                                        size="small"
                                        variant="contained"
                                        color="secondary"
                                        onGetProps={viewReturnItems}
                                    >
                                        {t("RETURNITEMS")}
                                    </Button>
                                </React.Fragment>
                            }
                        />
                    </div>
                )
            }
        />
    )
}

export default SaleReturnList