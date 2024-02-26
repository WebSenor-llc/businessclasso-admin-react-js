import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import { Button, Tab, Tabs } from "@mui/material";
import { showMessage } from "app/store/fuse/messageSlice";
import store from "app/store/index";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import apiService from "src/app/services/apiService/apiService";
import DraftAdList from "./tabs/DrafAdList";
import PausedAdList from "./tabs/PausedAdList";
import PublishedAdList from "./tabs/PublishedAdList";
import StoppedAdList from "./tabs/StoppedAdList";
import UnpublishedAdList from "./tabs/UnPublishedAdList";
import UnapprovedAdList from "./tabs/UnapprovedAdList";
import AppConfig from "src/utils/appConfig";
import AdminReportedAd from "./tabs/AdminReportedAd";

function AdminAdList() {
  const navigate = useNavigate();
  const [tabValue, setTabValue] = useState(0);
  const [loading, setLoading] = useState(false);
  const [modalData, setModalData] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [permission, setPermission] = useState(false);
  const [columns, setColumns] = useState([]);
  const [tableData, setTableData] = useState([]);
  const userRole = localStorage.getItem(AppConfig.localRoleKey)

  const checkPermission = (childData) => {
    setPermission(childData);
  };

  function handleChangeTab(event, value) {
    setTabValue(value);
  }

  function handleOpenModal(rowData) {
    setModalData(rowData);
    setShowModal(true);
  }

  function handleDuplicateAd() {
    setLoading(true);
    const payload = new FormData();
    payload.append("advertisement_id", modalData?.id);
    apiService
      .duplicateAdvertisement(payload)
      .then((res) => {
        if (res?.code == 200) {
          navigate(`/apps/create-ad-for-admin/form/${res?.data}`);
          store.dispatch(
            showMessage({ message: res?.message, variant: "success" })
          );
        }
      })
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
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
          title={"Admin Advertisements"}
          action="/apps/create-ad-for-admin/form"
          navigateBack={() => navigate(-1)}
          checkPermission={checkPermission}
          visibleButton={permission}
          permission={"admin_advertisement_create"}
          download={true}
          downloadData={tableData?.data?.data}
          columns={columns}
          downloadPdf={true}
        />
      }
      content={
        <div>
          <CommonActionModal
            open={showModal}
            onClose={() => setShowModal(false)}
            title={"Repeat Advertisement"}
            content={"Are you sure you want to repeat this Advertisement?"}
            actions={
              <>
                <Button variant="contained" onClick={() => setShowModal(false)}>
                  Cancel
                </Button>
                <Button
                  variant="contained"
                  color="secondary"
                  onClick={handleDuplicateAd}
                  disabled={loading ? true : false}
                >
                  Yes
                </Button>
              </>
            }
          />

          <Tabs
            value={tabValue}
            onChange={handleChangeTab}
            indicatorColor="secondary"
            textColor="secondary"
            variant="scrollable"
            scrollButtons="auto"
            classes={{ root: "w-full h-64 border-b-1" }}
          >
            <Tab className="h-64" label="Published" />
            <Tab className="h-64" label="Draft" />
            <Tab className="h-64" label="Paused" />
            <Tab className="h-64" label="Stopped" />
            <Tab className="h-64" label="Unpublished" />
            {userRole == 'super-admin' && (
              <Tab className="h-64" label="Pending Approval" />
            )}
            {userRole == 'super-admin' && (
              <Tab className="h-64" label="Paused By Admin" />
            )}
          </Tabs>
          <div className="px-6">
            {tabValue == 0 && (
              <PublishedAdList
                setTabValue={setTabValue}
                handleDuplicateAd={handleOpenModal}
                setDownloadData={setTableData}
                setColumns={setColumns}
              />
            )}

            {tabValue == 1 && (
              <DraftAdList
                handleDuplicateAd={handleOpenModal}
                setDownloadData={setTableData}
                setColumns={setColumns}
              />
            )}

            {tabValue == 2 && (
              <PausedAdList
                setTabValue={setTabValue}
                setDownloadData={setTableData}
                setColumns={setColumns}
              />
            )}

            {tabValue == 3 && (
              <StoppedAdList
                setDownloadData={setTableData}
                setColumns={setColumns}
                handleDuplicateAd={handleOpenModal}
              />
            )}

            {tabValue == 4 && (
              <UnpublishedAdList
                setColumns={setColumns}
                handleDuplicateAd={handleOpenModal}
              />
            )}

            {tabValue == 5 && (
              <UnapprovedAdList setColumns={setColumns} />
            )}

            {tabValue == 6 && (
              <AdminReportedAd
                setDownloadData={setTableData}
                setColumns={setColumns}
                setTabValue={setTabValue}
              />
            )}
          </div>
        </div>
      }
    />
  );
}

export default AdminAdList;
