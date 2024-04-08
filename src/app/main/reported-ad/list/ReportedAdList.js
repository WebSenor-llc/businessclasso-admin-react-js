import React, { useState } from "react";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import ListTable from "app/shared-components/table/ListTable";
import { useNavigate } from "react-router-dom";
import ViewUnApprovedAd from "../../create-ad/create-ad-for-vendor/list/tabs/ViewUnApprovedAd";
import { Button } from "@mui/material"
import DeleteReport from "./dialogs/DeleteReport";
import PauseAndDelete from "./dialogs/PauseAndDelete";
import { useTranslation } from "react-i18next";

const cols = [
  {
    id: "ads.campaign_name",
    align: "left",
    disablePadding: false,
    label: "Campaign Name",
    sort: false,
    showInFilter: true,
  },
  {
    id: "user.name",
    align: "left",
    disablePadding: false,
    label: "Reported By",
    sort: false,
    showInFilter: true,
    showBusinessName: true
  },
  {
    id: "type",
    align: "left",
    disablePadding: false,
    label: "Reported Type",
    sort: false,
    showInFilter: true,
  },
  {
    id: "comment",
    align: "left",
    disablePadding: false,
    label: "Comment",
    sort: false,
    showInFilter: true,
  },
  {
    id: "created_at",
    align: "left",
    disablePadding: false,
    label: "Reported On",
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

function ReportedAdList() {
  const { t } = useTranslation("create-adv")
  const navigate = useNavigate();
  const [tableData, setTableData] = useState(null);
  const [permission, setPermission] = useState(false);
  const [refreshTable, setRefreshTable] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [showViewAdModal, setShowViewAdModal] = useState(false)
  const [showPauseModal, setShowPauseModal] = useState(false)
  const [modalData, setModalData] = useState(null)

  const checkPermission = (childData) => {
    setPermission(childData);
  };

  const onGetTableData = (childData) => {
    setTableData(childData);
  };

  function handleViewAd(rowData) {
    setModalData(rowData?.ads)
    setShowViewAdModal(true)
  }

  function handleDeleteReport(rowData) {
    setModalData(rowData)
    setShowDeleteModal(true)
  }

  function handlePauseAd(rowData) {
    setModalData({ ...rowData, modalAction: "pause" })
    setShowPauseModal(true)
  }

  function handleStopAd(rowData) {
    setModalData({ ...rowData, modalAction: "stop" })
    setShowPauseModal(true)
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
          title={t("REPORTEDADVERTISEMENTS")}
          navigateBack={() => { navigate(-1) }}
          download={true}
          downloadData={tableData?.data?.data}
          columns={["ads.campaign_name", "user.name", "type", "comment", "created_at"]}
          downloadPdf={true}
        />
      }
      content={
        <div className="px-6">
          <ListTable
            propsFilter={true}
            isCheckbox={false}
            cols={cols}
            onGetTableData={onGetTableData}
            resource={"reported-ads"}
            actionLength={2}
            isRefresh={refreshTable}
            resetRefresh={setRefreshTable}
            viewAdAnalytics={
              <Button
                size="small"
                color="secondary"
                variant="contained"
                onGetProps={handleViewAd}
              >
                {t("VIEWDETAILS")}
              </Button>
            }
            viewRowData={
              <React.Fragment>
                <Button
                  size="small"
                  color="secondary"
                  variant="contained"
                  onGetProps={handlePauseAd}
                >
                  {t("TEMPORARILYPAUSE")}
                </Button>
              </React.Fragment>
            }
            deleteRowDataAction={
              <Button
                size="small"
                variant="outlined"
                className="text-white rounded-md  "
                style={{ background: "#134697" }}
                onGetProps={handleStopAd}
              >
                {t("STOPAD")}
              </Button>
            }
            editRoleAction={
              <Button
                size="small"
                variant="outlined"
                className="text-white rounded-md  "
                style={{ background: "#134697" }}
                onGetProps={handleDeleteReport}
              >
                {t("CONTINUE")}
              </Button>
            }
          />

          <ViewUnApprovedAd
            t={t}
            adData={modalData}
            show={showViewAdModal}
            setShow={setShowViewAdModal}
          />

          {showDeleteModal && (
            <DeleteReport
              t={t}
              modalData={modalData}
              showDeleteModal={showDeleteModal}
              setRefreshTable={setRefreshTable}
              setShowDeleteModal={setShowDeleteModal}
            />
          )}

          {showPauseModal && (
            <PauseAndDelete
              t={t}
              modalData={modalData}
              showPauseModal={showPauseModal}
              setRefreshTable={setRefreshTable}
              setShowPauseModal={setShowPauseModal}
            />
          )}
        </div>
      }
    />
  );
}

export default ReportedAdList;
