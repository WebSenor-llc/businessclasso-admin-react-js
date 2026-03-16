import FusePageCarded from "@fuse/core/FusePageCarded";
import { Button, Tab, Tabs } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import { showMessage } from "app/store/fuse/messageSlice";
import store from "app/store/index";
import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import ConfirmationModal from "src/app/common/common-action-modal/ConfirmationModal";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import apiService from "src/app/services/apiService/apiService";
import DigitalScreenAnalytics from "./DigitalScreenAnalytics";

const digitalScreenCols = [
  {
    id: "digital_partner.id",
    align: "left",
    disablePadding: false,
    label: "Screen Id",
    sort: false,
    showInFilter: true,
  },
  {
    id: "category.name",
    align: "left",
    disablePadding: false,
    label: "Category",
    sort: false,
    showInFilter: true,
  },
  {
    id: "address",
    align: "left",
    disablePadding: false,
    label: "Address",
    sort: false,
    showInFilter: true,
    getFullAddress: true,
  },
  {
    id: "status",
    align: "left",
    disablePadding: false,
    label: "Status",
    sort: false,
    showInFilter: true,
  },
  {
    id: "created_at",
    align: "left",
    disablePadding: false,
    label: "Created At",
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

const queryCols = [
  {
    id: "seller.name",
    align: "left",
    disablePadding: false,
    label: "Partner name",
    sort: false,
    showInFilter: false,
  },
  {
    id: "seller.email",
    align: "left",
    disablePadding: false,
    label: "Partner email",
    sort: false,
    showInFilter: false,
  },
  {
    id: "message",
    align: "left",
    disablePadding: false,
    label: "Query",
    sort: false,
    showInFilter: false,
  },
];

const DigitalScreenList = () => {
  const navigate = useNavigate();
  const [tabValue, setTabValue] = useState(0);
  const [loading, setloading] = useState(false);
  const { t } = useTranslation("digital-screen");
  const [tableData, setTableData] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [permission, setPermission] = useState(false);
  const [refreshTable, setRefreshTable] = useState(false);
  const [modalData, setModalData] = useState({ data: null, type: "" });

  function handleChangeTab(event, value) {
    setTabValue(value);
  }

  const checkPermission = (childData) => {
    setPermission(childData);
  };

  const onGetTableData = (childData) => {
    setTableData(childData);
  };

  const handleViewDetails = (rowData) => {
    navigate(`/apps/recorded-duration/${rowData?.id}`);
  };

  const handleApproveUnApprove = (rowData, type) => {
    setModalData({ data: rowData, type });
    setShowModal(true);
  };

  const changeStatus = async () => {
    setloading(true);
    try {
      const payload = new FormData();
      payload.append("id", modalData?.data?.id);
      payload.append("status", modalData?.type);
      const response = await apiService.updateDigitalScreenStatus(
        modalData?.data?.id,
        payload,
      );
      if (response?.code == 200) {
        setRefreshTable(true);
        setShowModal(false);
        store.dispatch(
          showMessage({ message: response?.message, variant: "success" }),
        );
      }
    } catch (error) {
      console.log(error);
    } finally {
      setloading(false);
    }
  };

  return (
    <FusePageCarded
      classes={{
        content: "flex",
        contentCard: "overflow-hidden",
        header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
      }}
      header={<CommonListHeader title={t("digitalScreens")} />}
      content={
        <>
          <DigitalScreenAnalytics />

          <Tabs
            value={tabValue}
            onChange={handleChangeTab}
            indicatorColor="secondary"
            textColor="secondary"
            variant="scrollable"
            scrollButtons="auto"
            classes={{ root: "w-full h-64 border-b-1" }}
          >
            <Tab className="h-64" label="Digital Screens" />
            <Tab className="h-64" label="Queries" />
          </Tabs>

          {tabValue === 0 && (
            <ListTable
              cols={digitalScreenCols}
              actionLength={2}
              isCheckbox={false}
              propsFilter={false}
              isRefresh={refreshTable}
              sendNotification={false}
              resetRefresh={setRefreshTable}
              onGetTableData={onGetTableData}
              resource={"digital-screen-list"}
              editRoleAction={
                <Button
                  size="small"
                  color="secondary"
                  variant="contained"
                  onGetProps={handleViewDetails}
                >
                  {t("viewRecordedDurations")}
                </Button>
              }
              viewRowData={
                <React.Fragment>
                  <Button
                    size="small"
                    color="secondary"
                    variant="contained"
                    onGetProps={(ev) =>
                      navigate(`/apps/digital-screen/${ev.id}`)
                    }
                  >
                    View Details
                  </Button>
                </React.Fragment>
              }
              approveAction={
                <Button
                  size="small"
                  color="secondary"
                  variant="contained"
                  onGetProps={(d) => handleApproveUnApprove(d, "Approved")}
                >
                  {t("approve")}
                </Button>
              }
              unApproveAction={
                <Button
                  size="small"
                  onGetProps={(d) => handleApproveUnApprove(d, "Rejected")}
                >
                  {t("unApprove")}
                </Button>
              }
            />
          )}

          {tabValue === 1 && (
            <ListTable
              cols={queryCols}
              actionLength={2}
              isCheckbox={false}
              propsFilter={false}
              sendNotification={false}
              onGetTableData={onGetTableData}
              resource={"get-digital-screen-query"}
            />
          )}

          {showModal && (
            <ConfirmationModal
              disable={loading}
              show={showModal}
              setShow={setShowModal}
              onSubmit={changeStatus}
              title={t("digitalScreens")}
              message={
                modalData?.type == "Rejectedq"
                  ? t("rejectMsg")
                  : t("approveMsg")
              }
            />
          )}
        </>
      }
    />
  );
};

export default DigitalScreenList;
