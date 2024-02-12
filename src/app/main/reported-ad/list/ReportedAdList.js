import React, { useState } from "react";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import ListTable from "app/shared-components/table/ListTable";
import { useNavigate } from "react-router-dom";
import ViewUnApprovedAd from "../../create-ad/create-ad-for-vendor/list/tabs/ViewUnApprovedAd";
import { Button } from "@mui/material"
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal";
import apiService from "src/app/services/apiService/apiService";
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice"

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
  const navigate = useNavigate();
  const [tableData, setTableData] = useState(null);
  const [permission, setPermission] = useState(false);
  const [refreshTable, setRefreshTable] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [deleteModalData, setDeleteModalData] = useState(null)
  const [showViewAdModal, setShowViewAdModal] = useState(false)
  const [viewAdData, setViewAdData] = useState(null)

  const checkPermission = (childData) => {
    setPermission(childData);
  };

  const onGetTableData = (childData) => {
    setTableData(childData);
  };

  function handleViewAd(rowData) {
    setViewAdData(rowData?.ads)
    setShowViewAdModal(true)
  }

  function handleDeleteAd(rowData) {
    setDeleteModalData(rowData)
    setShowDeleteModal(true)
  }

  function handleDeleteSubmit() {
    setDeleting(true)
    apiService.deleteReportedAd(deleteModalData?.id).then(res => {
      if (res?.code == 200) {
        setRefreshTable(true)
        setShowDeleteModal(false)
        store.dispatch(showMessage({ message: res?.message, variant: "success" }))
      }
    }).catch(error => console.log(error)).finally(() => setDeleting(false))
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
          title={"Reported Advertisements"}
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
            viewRowData={
              <React.Fragment>
                <Button
                  size="small"
                  color="secondary"
                  variant="contained"
                  onGetProps={handleViewAd}
                >
                  View Details
                </Button>
              </React.Fragment>
            }
            editRoleAction={
              <Button
                size="small"
                variant="outlined"
                className="text-white rounded-md  "
                style={{ background: "#134697" }}
                onGetProps={handleDeleteAd}
              >
                Delete
              </Button>
            }
          />

          <ViewUnApprovedAd
            adData={viewAdData}
            show={showViewAdModal}
            setShow={setShowViewAdModal}
          />

          {showDeleteModal && (
            <CommonActionModal
              open={showDeleteModal}
              title="Delete Confirmation"
              content="Are you sure you want to delete this report?"
              actions={
                <React.Fragment>
                  <Button
                    size="small"
                    onClick={() => setShowDeleteModal(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    size="small"
                    color="secondary"
                    variant="contained"
                    disabled={Boolean(deleting)}
                    onClick={handleDeleteSubmit}
                  >
                    {deleting ? "Please wait" : "Yes"}
                  </Button>
                </React.Fragment>
              }
            />
          )}
        </div>
      }
    />
  );
}

export default ReportedAdList;
