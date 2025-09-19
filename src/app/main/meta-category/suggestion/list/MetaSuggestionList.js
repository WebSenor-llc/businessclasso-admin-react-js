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
    id: "user.name",
    align: "left",
    disablePadding: false,
    label: "Suggestion From",
    sort: false,
    showInFilter: true,
    showBusinessName: true,
  },
  {
    id: "name",
    align: "left",
    disablePadding: false,
    label: "Suggestion",
    sort: false,
    showInFilter: true,
  },
  {
    id: "type",
    align: "left",
    disablePadding: false,
    label: "Type",
    sort: false,
    showInFilter: true,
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

function MetaSuggestionList() {
  const { t } = useTranslation("meta-category");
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
      payload.append(
        "status",
        modalData?.type == "accept" ? "Approved" : "Reject"
      );
      const response = await apiService.metaApproveReject(payload);
      if (response?.code == 200) {
        setShowModal(false);
        setRefreshTable(true);
        store.dispatch(
          showMessage({
            message: "Suggestion Updated Successfully!",
            variant: "success",
          })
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
            title={t("METACATEGORYSUGGESTIONS")}
            action={"/apps/meta-category/form"}
            metaCategoryForm
            navigateBack={() => {
              navigate(-1);
            }}
            download={true}
            downloadData={tableData?.data?.data}
            columns={["name", "type", "created_at"]}
            downloadPdf={true}
          />
        }
        content={
          <ListTable
            propsFilter={true}
            isCheckbox={false}
            cols={cols}
            isCategories={true}
            onGetTableData={onGetTableData}
            resource={"meta-suggestions-list"}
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
          title={t("METACATEGORYSUGGESTIONS")}
          message={
            modalData?.type == "reject" ? t("rejectmsg") : t("acceptmsg")
          }
        />
      )}
    </React.Fragment>
  );
}

export default MetaSuggestionList;
