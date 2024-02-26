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
import { useTranslation } from "react-i18next";

function AdminAdList() {
  const { t } = useTranslation("create-adv")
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
          title={t("ADMINADVERTISEMENTS")}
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
            title={t("REPEATADVERTISEMENT")}
            content={t("REPEATCONFIRMATION")}
            actions={
              <>
                <Button variant="contained" onClick={() => setShowModal(false)}>
                  {t("CANCEL")}
                </Button>
                <Button
                  variant="contained"
                  color="secondary"
                  onClick={handleDuplicateAd}
                  disabled={loading ? true : false}
                >
                  {t("YES")}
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
            <Tab className="h-64" label={t("PUBLISHED")} />
            <Tab className="h-64" label={t("DRAFT")} />
            <Tab className="h-64" label={t("PAUSED")} />
            <Tab className="h-64" label={t("STOPPED")} />
            <Tab className="h-64" label={t("UNPUBLISHED")} />
            {userRole == 'super-admin' && (
              <Tab className="h-64" label={t("PENDINGAPPROVAL")} />
            )}
            {userRole == 'super-admin' && (
              <Tab className="h-64" label={t("PAUSEDBYADMIN")} />
            )}
          </Tabs>

          <div className="px-6">
            {tabValue == 0 && (
              <PublishedAdList
                t={t}
                setTabValue={setTabValue}
                handleDuplicateAd={handleOpenModal}
                setDownloadData={setTableData}
                setColumns={setColumns}
              />
            )}

            {tabValue == 1 && (
              <DraftAdList
                t={t}
                handleDuplicateAd={handleOpenModal}
                setDownloadData={setTableData}
                setColumns={setColumns}
              />
            )}

            {tabValue == 2 && (
              <PausedAdList
                t={t}
                setTabValue={setTabValue}
                setDownloadData={setTableData}
                setColumns={setColumns}
              />
            )}

            {tabValue == 3 && (
              <StoppedAdList
                t={t}
                setDownloadData={setTableData}
                setColumns={setColumns}
                handleDuplicateAd={handleOpenModal}
              />
            )}

            {tabValue == 4 && (
              <UnpublishedAdList
                t={t}
                setColumns={setColumns}
                handleDuplicateAd={handleOpenModal}
              />
            )}

            {tabValue == 5 && (
              <UnapprovedAdList t={t} setColumns={setColumns} />
            )}

            {tabValue == 6 && (
              <AdminReportedAd
                t={t}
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
