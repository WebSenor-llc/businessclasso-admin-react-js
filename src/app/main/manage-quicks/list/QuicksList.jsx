import FusePageCarded from "@fuse/core/FusePageCarded";
import { Button, Tab, Tabs } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import { showMessage } from "app/store/fuse/messageSlice";
import store from "app/store/index";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import ConfirmationModal from "src/app/common/common-action-modal/ConfirmationModal";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import apiService from "src/app/services/apiService/apiService";
import ViewQuickDetails from "./ViewQuickDetails";

const cols = [
  {
    id: "user.name",
    align: "left",
    disablePadding: false,
    label: "Uploaded By",
    sort: false,
    showInFilter: false,
  },
  {
    id: "user.mobile",
    align: "left",
    disablePadding: false,
    label: "Mobile",
    sort: false,
    showInFilter: false,
  },
  {
    id: "type",
    align: "left",
    disablePadding: false,
    label: "Quick Type",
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

const QuicksList = () => {
  const { t } = useTranslation("quicks");
  const [tabValue, setTabValue] = useState(0);
  const [loading, setLoading] = useState(false);
  const [tableData, setTableData] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [permission, setPermission] = useState(false);
  const [refreshTable, setRefreshTable] = useState(false);
  const [showViewDetails, setShowViewDetails] = useState(false);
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

  const handleApproveUnApprove = (rowData, type) => {
    setModalData({ data: rowData, type });
    setShowModal(true);
  };

  const changeStatus = async () => {
    setLoading(true);
    try {
      const _payload = new FormData();
      _payload.append("id", modalData?.data?.id);
      _payload.append("status", modalData?.type == "Approved" ? 1 : 0);

      const response = await apiService.updateQuickStatus(_payload);

      if (response.code == 200) {
        setShowModal(false);
        setRefreshTable(true);
        store.dispatch(
          showMessage({ message: response?.message, variant: "success" })
        );
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = (rowData) => {
    setModalData({ data: rowData, type: "View" });
    setShowViewDetails(true);
  };

  return (
    <FusePageCarded
      classes={{
        content: "flex",
        contentCard: "overflow-hidden",
        header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
      }}
      header={<CommonListHeader title={t("quicks")} />}
      content={
        <>
          <Tabs
            value={tabValue}
            onChange={handleChangeTab}
            indicatorColor="secondary"
            textColor="secondary"
            variant="scrollable"
            scrollButtons="auto"
            classes={{ root: "w-full h-64 border-b-1" }}
          >
            <Tab className="h-64" label={t("approvedQuicks")} />
            <Tab className="h-64" label={t("unapprovedQuicks")} />
          </Tabs>

          <ListTable
            cols={cols}
            key={tabValue}
            actionLength={2}
            propsFilter={true}
            isCheckbox={false}
            isRefresh={refreshTable}
            resetRefresh={setRefreshTable}
            onGetTableData={onGetTableData}
            resource={`get-quick?is_publish=${tabValue === 0 ? 1 : 0}`}
            editRoleAction={
              <Button
                size="small"
                color="secondary"
                variant="contained"
                onGetProps={handleViewDetails}
              >
                {t("view")}
              </Button>
            }
            approveAction={
              tabValue === 1 && (
                <Button
                  size="small"
                  color="secondary"
                  variant="contained"
                  onGetProps={(d) => handleApproveUnApprove(d, "Approved")}
                >
                  {t("approve")}
                </Button>
              )
            }
            unApproveAction={
              tabValue === 0 && (
                <Button
                  size="small"
                  onGetProps={(d) => handleApproveUnApprove(d, "Rejected")}
                >
                  {t("unApprove")}
                </Button>
              )
            }
          />

          {showModal && (
            <ConfirmationModal
              show={showModal}
              disable={loading}
              title={t("quicks")}
              setShow={setShowModal}
              onSubmit={changeStatus}
              message={
                modalData?.type == "Rejected" ? t("rejectMsg") : t("approveMsg")
              }
            />
          )}

          {showViewDetails && (
            <ViewQuickDetails
              show={showViewDetails}
              data={modalData?.data}
              onClose={() => setShowViewDetails(false)}
            />
          )}
        </>
      }
    />
  );
};

export default QuicksList;
