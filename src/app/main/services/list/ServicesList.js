import FusePageCarded from "@fuse/core/FusePageCarded";
import ListTable from "app/shared-components/table/ListTable";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import { Button } from "@mui/material";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import hasActionPermission from "src/utils/hasActionPermission";
import { selectUser } from "app/store/userSlice";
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
    id: "category.name",
    align: "left",
    disablePadding: false,
    label: "Product Category",
    sort: false,
    showInFilter: true,
  },
  {
    id: "price",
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
    id: "tax_value",
    align: "left",
    disablePadding: false,
    label: "Tax",
    sort: false,
    showInFilter: true,
  },
  {
    id: "cashback_value",
    align: "left",
    disablePadding: false,
    label: "Cashback",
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

function ServicesList() {
  const user = useSelector(selectUser);
  const navigate = useNavigate();
  const { t } = useTranslation("manage-service");
  const [permission, setPermission] = useState(false);
  const [tableData, setTableData] = useState(null);
  const allPermissions = useSelector(({ auth }) => auth.permissions);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isRefresh, setIsRefresh] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState({
    data: null,
    show: false,
  });

  const checkPermission = (childData) => {
    setPermission(childData);
  };

  const onGetTableData = (childData) => {
    setTableData(childData);
  };

  function pageEditProps(rowData) {
    navigate("/apps/services/form/" + rowData?.id);
  }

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
            message: "Service deleted successfully.",
            variant: "success",
          })
        );
        setIsRefresh(true);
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
            title={t("SERVICES")}
            action={"/apps/services/form"}
            navigateBack={() => navigate(-1)}
            checkPermission={checkPermission}
            visibleButton={permission}
            permission={"accounting_services_create"}
          />
        }
        content={
          <div className="px-6">
            <ListTable
              propsFilter={true}
              isCheckbox={true}
              cols={cols}
              onGetTableData={onGetTableData}
              isRefresh={isRefresh}
              resetRefresh={setIsRefresh}
              resource={`product?item_type=Service&store_id=${user?.data?.selected_store?.id}`}
              editRoleAction={
                // hasActionPermission("accounting_services_update") ? (
                <Button
                  color="secondary"
                  variant="contained"
                  size="small"
                  onGetProps={pageEditProps}
                >
                  {t("EDIT")}
                </Button>
                // ) : ""
              }
              viewProductDetails={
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

export default ServicesList;
