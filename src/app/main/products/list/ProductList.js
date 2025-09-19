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
import apiService from "src/app/services/apiService/apiService";
import { showMessage } from "app/store/fuse/messageSlice";
import store from "app/store/index";
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal";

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
    id: "type",
    align: "left",
    disablePadding: false,
    label: "Item Type",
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
    quantity: true,
  },
  {
    id: "total_sold",
    align: "left",
    disablePadding: false,
    label: "Total Sold Quantity",
    sort: false,
    showInFilter: true,
    quantity: true,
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
  const { t } = useTranslation("manage-products");
  const navigate = useNavigate();
  const user = useSelector(selectUser);
  const [permission, setPermission] = useState(false);
  const [tableData, setTableData] = useState(null);
  const [refreshTable, setRefreshTable] = useState(false);
  const [searchedValue, setSearchedValue] = useState("");
  const [debounceTimeout, setDebounceTimeout] = useState(null);
  const allPermissions = useSelector(({ auth }) => auth.permissions);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState({
    data: null,
    show: false,
  });

  const checkPermission = (childData) => {
    setPermission(childData);
  };

  function pageEditProps(rowData) {
    navigate("/apps/product/form/" + rowData?.uuid);
  }

  function viewDetails(rowData) {
    navigate("/apps/product/details/" + rowData?.id, {
      state: {
        product_name: rowData?.name,
      },
    });
  }

  const onGetTableData = (childData) => {
    setTableData(childData);
  };

  const handleSearchProduct = (e) => {
    if (debounceTimeout) {
      clearTimeout(debounceTimeout);
    }
    setDebounceTimeout(
      setTimeout(() => {
        setSearchedValue(e.target.value);
        setRefreshTable(true);
      }, 1000)
    );
  };

  function openDeleteModal(rowData) {
    setShowDeleteModal({ data: rowData, show: true });
  }

  const handleClose = () => {
    setShowDeleteModal({ data: null, show: false });
  };

  const handleDeleteService = async () => {
    setIsDeleting(true);
    try {
      const response = await apiService.deleteProducts(
        showDeleteModal?.data?.id
      );

      if (response?.data?.code == 200) {
        store.dispatch(
          showMessage({
            message: "Product deleted successfully.",
            variant: "success",
          })
        );
        setRefreshTable(true);
        handleClose();
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <React.Fragment>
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
            permission={"accounting_product_create"}
            download={true}
            downloadData={tableData?.data?.data}
            columns={[
              "name",
              "master_product.barcode_no",
              "category.name",
              "total_qty",
            ]}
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
              resource={`products`}
              advanceSearch={searchedValue}
              isRefresh={refreshTable}
              resetRefresh={setRefreshTable}
              barcodePrint
              editRoleAction={
                hasActionPermission(
                  "accounting_product_update",
                  allPermissions
                ) ? (
                  <Button
                    color="secondary"
                    variant="contained"
                    size="small"
                    onGetProps={pageEditProps}
                  >
                    {t("EDIT")}
                  </Button>
                ) : (
                  ""
                )
              }
              viewProductDetails={
                hasActionPermission(
                  "view_accounting_product_details",
                  allPermissions
                ) ? (
                  <Button
                    color="secondary"
                    variant="contained"
                    size="small"
                    onGetProps={viewDetails}
                  >
                    {t("VIEWDETAILS")}
                  </Button>
                ) : (
                  ""
                )
              }
              deleteProduct={
                <Button
                  color="error"
                  variant="contained"
                  size="small"
                  onGetProps={openDeleteModal}
                >
                  {t("DELETE")}
                </Button>
              }
            />
          </div>
        }
      />

      {showDeleteModal.show && (
        <CommonActionModal
          open={showDeleteModal.show}
          handleClose={handleClose}
          content={<div>{t("deletemsg")}</div>}
          actions={
            <div class>
              <Button
                color="primary"
                variant="contained"
                size="small"
                onClick={handleClose}
              >
                {t("CANCEL")}
              </Button>
              <Button
                color="primary"
                variant="contained"
                size="small"
                className="ml-4"
                disabled={Boolean(isDeleting)}
                onClick={handleDeleteService}
              >
                {isDeleting ? t("PLEASEWAIT") : t("DELETE")}
              </Button>
            </div>
          }
        />
      )}
    </React.Fragment>
  );
}

export default ProductList;
