import FusePageCarded from "@fuse/core/FusePageCarded";
import { Button } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import { showMessage } from "app/store/fuse/messageSlice";
import store from "app/store/index";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import ConfirmationModal from "src/app/common/common-action-modal/ConfirmationModal";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import apiService from "src/app/services/apiService/apiService";

const cols = [
  {
    id: "name",
    align: "left",
    disablePadding: false,
    label: "Name",
    sort: false,
    showInFilter: false,
  },
  {
    id: "type",
    align: "left",
    disablePadding: false,
    label: "Item Type",
    sort: false,
    showInFilter: false,
  },
  {
    id: "status",
    align: "left",
    disablePadding: false,
    label: "Status",
    sort: false,
    showInFilter: false,
  },
  {
    id: "created_at",
    align: "left",
    disablePadding: false,
    label: "Created At",
    sort: false,
    showInFilter: false,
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

const GlobalProductCategory = () => {
  const { t } = useTranslation("global-management");
  const navigate = useNavigate();
  const [tableData, setTableData] = useState(null);
  const [permission, setPermission] = useState(false);
  const [loading, setloading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalData, setModalData] = useState(null);
  const [refreshTable, setRefreshTable] = useState(false);

  const checkPermission = (childData) => {
    setPermission(childData);
  };

  const onGetTableData = (childData) => {
    setTableData(childData);
  };

  const clickOnAcceptReject = (rowData, type) => {
    setModalData({ type, id: rowData?.id });
    setShowModal(true);
  };

  const changeStatus = async () => {
    setloading(true);
    try {
      const payload = new FormData();
      payload.append("id", modalData?.id);
      payload.append("status", "Approved");
      payload.append("type", "category");
      payload.append("_method", "PUT");
      const response = await apiService.updateGlobalData(
        modalData?.id,
        payload
      );
      if (response?.code == 200) {
        setRefreshTable(true);
        setShowModal(false);
        store.dispatch(
          showMessage({ message: response?.message, variant: "success" })
        );
      }
    } catch (error) {
      console.log(error);
    } finally {
      setloading(false);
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
            navigateBack={() => navigate(-1)}
            title={`${t("global")} ${t("productservicecategory")} ${t(
              "management"
            )}`}
          />
        }
        content={
          <ListTable
            propsFilter={true}
            isCheckbox={false}
            cols={cols}
            isCategories={true}
            onGetTableData={onGetTableData}
            resource={"master-product?list_type=category"}
            isRefresh={refreshTable}
            resetRefresh={setRefreshTable}
            editRoleAction={
              <Button
                size="small"
                color="secondary"
                variant="contained"
                onGetProps={(v) => clickOnAcceptReject(v, "accept")}
              >
                {t("accept")}
              </Button>
            }
          />
        }
      />

      {showModal && (
        <ConfirmationModal
          disable={loading}
          show={showModal}
          setShow={setShowModal}
          onSubmit={changeStatus}
          title={`${t("global")} ${t("productservicecategory")} ${t(
            "management"
          )}`}
          message={
            modalData?.type == "reject"
              ? t("rejectmsg")
              : t("acceptcategorymsg")
          }
        />
      )}
    </React.Fragment>
  );
};

export default GlobalProductCategory;
