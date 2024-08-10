import FusePageCarded from "@fuse/core/FusePageCarded";
import { TextField, } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import store from "app/store/index";
import React, { useState } from "react"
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
        id: "sell.customer_name",
        align: "left",
        disablePadding: false,
        label: "Customer Name",
        sort: false,
        showInFilter: true,
    },
    {
        id: "product.name",
        align: "left",
        disablePadding: false,
        label: "Product",
        sort: false,
        showInFilter: true,
    },
    {
        id: "common_identifier",
        align: "left",
        disablePadding: false,
        label: "IMEI/Serial Number",
        sort: false,
        showInFilter: true,
    },
    {
        id: "qty",
        align: "left",
        disablePadding: false,
        label: "Return Quantity",
        sort: false,
        showInFilter: true,
    },
    {
        id: "per_product_price",
        align: "left",
        disablePadding: false,
        label: "Price",
        sort: false,
        showInFilter: true,
    },
    {
        id: "tax_type",
        align: "left",
        disablePadding: false,
        label: "Tax Type",
        sort: false,
        showInFilter: true,
    },
    {
        id: "product.tax",
        align: "left",
        disablePadding: false,
        label: "Tax (%)",
        sort: false,
        showInFilter: true,
    },
    {
        id: "tax_value",
        align: "left",
        disablePadding: false,
        label: "Tax Value",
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
        id: "return_date",
        align: "left",
        disablePadding: false,
        label: "Return Date",
        sort: false,
        showInFilter: true,
    },
]

function SaleReturnList() {
    const { t } = useTranslation("manage-sale")
    const navigate = useNavigate()
    const { user } = store.getState()
    const [permission, setPermission] = useState(false);
    const [tableData, setTableData] = useState(null);
    const [refreshTable, setRefreshTable] = useState(false)
    const [searchedValue, setSearchedValue] = useState('')
    const [debounceTimeout, setDebounceTimeout] = useState(null);

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    const onGetTableData = (childData) => {
        setTableData(childData);
    };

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
                        resource={"sale-return-list?store_id=" + user?.data?.selected_store?.id}
                        advanceSearch={searchedValue}
                        isRefresh={refreshTable}
                        resetRefresh={setRefreshTable}
                        actionLength={2}
                    />
                </div>
            }
        />
    )
}

export default SaleReturnList