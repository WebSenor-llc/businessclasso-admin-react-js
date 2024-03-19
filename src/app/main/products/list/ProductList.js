import React, { useState } from "react";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import ListTable from "app/shared-components/table/ListTable";
import { useNavigate } from "react-router-dom";
import { Button, TextField } from "@mui/material";
import hasActionPermission from "src/utils/hasActionPermission";
import { useSelector } from "react-redux";
import { selectUser } from "app/store/userSlice";
import { useTranslation } from "react-i18next";

const cols = [
    {
        id: "images[0]image_src",
        align: "left",
        disablePadding: false,
        label: "Image",
        sort: false,
        showInFilter: false,
        vendorStore: true,
        isImageSrc: true,
    },
    {
        id: "name",
        align: "left",
        disablePadding: false,
        label: "Name",
        sort: false,
        showInFilter: true,
    },
    {
        id: "master_product.barcode_no",
        align: "left",
        disablePadding: false,
        label: "Barcode Number",
        sort: false,
        showInFilter: true,
    },
    {
        id: "category.name",
        align: "left",
        disablePadding: false,
        label: "Product Category",
        sort: false,
        showInFilter: true,
    },
    {
        id: "total_qty",
        align: "left",
        disablePadding: false,
        label: "Available Quantity",
        sort: false,
        showInFilter: true,
        quantity: true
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

function ProductList() {
    const { t } = useTranslation("manage-products")
    const navigate = useNavigate();
    const [permission, setPermission] = useState(false);
    const [tableData, setTableData] = useState(null);
    const [refreshTable, setRefreshTable] = useState(false)
    const [searchedValue, setSearchedValue] = useState('')
    const [debounceTimeout, setDebounceTimeout] = useState(null);
    const allPermissions = useSelector(({ auth }) => auth.permissions)
    const user = useSelector(selectUser);

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    function pageEditProps(rowData) {
        navigate("/apps/product/form/" + rowData?.uuid);
    }

    function viewDetails(rowData) {
        navigate("/apps/product/details/" + rowData?.id, {
            state: {
                product_name: rowData?.name
            }
        })
    }

    const onGetTableData = (childData) => {
        setTableData(childData);
    };

    const handleSearchProduct = (e) => {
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
                    title={t("PRODUCTS")}
                    action={"/apps/product/form"}
                    navigateBack={() => navigate(-1)}
                    checkPermission={checkPermission}
                    visibleButton={permission}
                    permission={'accounting_product_create'}
                    download={true}
                    downloadData={tableData?.data?.data}
                    columns={["name", "master_product.barcode_no", "category.name", "total_qty"]}
                    downloadPdf={true}
                />
            }
            content={
                <div className="px-6">
                    <div className="flex items-center gap-10 p-10 justify-center">
                        <TextField
                            label={t("SEARCHPRODUCTS")}
                            type="text"
                            variant="outlined"
                            className="w-full"
                            onChange={handleSearchProduct}
                        />
                    </div>

                    <ListTable
                        propsFilter={true}
                        isCheckbox={false}
                        cols={cols}
                        onGetTableData={onGetTableData}
                        resource={`products?item_type=Product&store_id=${user?.data?.selected_store?.id}`}
                        advanceSearch={searchedValue}
                        isRefresh={refreshTable}
                        resetRefresh={setRefreshTable}
                        barcodePrint
                        editRoleAction={
                            hasActionPermission("accounting_product_update", allPermissions) ? (
                                <Button
                                    color="secondary"
                                    variant="contained"
                                    size="small"
                                    onGetProps={pageEditProps}
                                >
                                    {t("EDIT")}
                                </Button>
                            ) : ""
                        }
                        viewProductDetails={
                            hasActionPermission("view_accounting_product_details", allPermissions) ? (
                                <Button
                                    color="secondary"
                                    variant="contained"
                                    size="small"
                                    onGetProps={viewDetails}
                                >
                                    {t("VIEWDETAILS")}
                                </Button>
                            ) : ""
                        }
                    />
                </div>
            }
        />
    )
}

export default ProductList