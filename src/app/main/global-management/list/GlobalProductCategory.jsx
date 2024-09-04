import FusePageCarded from "@fuse/core/FusePageCarded";
import { Button } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import ConfirmationModal from "src/app/common/common-action-modal/ConfirmationModal";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";

const cols = [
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

  const changeStatus = () => {};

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
            title={`${t("global")} ${t("productservicecategory")} ${t("management")}`}
          />
        }
        content={
          <ListTable
            propsFilter={true}
            isCheckbox={false}
            cols={cols}
            isCategories={true}
            onGetTableData={onGetTableData}
            resource={"master-product"}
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
            viewBankDetails={
              <Button
                size="small"
                onGetProps={(v) => clickOnAcceptReject(v, "reject")}
                style={{ background: "#134697" }}
                className="text-white rounded-md"
              >
                {t("reject")}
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
          title={`${t("global")} ${t("productservicecategory")} ${t("management")}`}
          message={
            modalData?.type == "reject" ? t("rejectmsg") : t("acceptcategorymsg")
          }
        />
      )}
    </React.Fragment>
  );
};

export default GlobalProductCategory;
