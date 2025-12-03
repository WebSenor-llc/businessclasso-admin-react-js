import { useMemo, useState } from "react";
import { Button, Tab, Tabs } from "@mui/material";
import FusePageCarded from "@fuse/core/FusePageCarded";
import ListTable from "app/shared-components/table/ListTable";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import ConfirmationModal from "src/app/common/common-action-modal/ConfirmationModal";
import apiService from "src/app/services/apiService/apiService";
import { showMessage } from "app/store/fuse/messageSlice";
import store from "app/store/index";

const cols = [
  {
    id: "campaign_name",
    align: "left",
    disablePadding: false,
    label: "Capaign Name",
    sort: false,
    showInFilter: true,
  },
  {
    id: "images[0]image_src",
    align: "lef",
    disablePadding: false,
    label: "Banner",
    vendorStore: true,
    sort: false,
    showInFilter: false,
    isImageSrc: true,
  },
  {
    id: "total_budget",
    align: "left",
    disablePadding: false,
    label: "Total Budget",
    sort: false,
    showInFilter: true,
  },
  {
    id: "remaining_budget",
    align: "left",
    disablePadding: false,
    label: "Prepaid Remaining Budget",
    sort: false,
    showInFilter: true,
  },
  {
    id: "postpaid_budget",
    align: "left",
    disablePadding: false,
    label: "Postpaid Budget",
    sort: false,
    showInFilter: true,
  },
  {
    id: "postpaid_remaining_budget",
    align: "left",
    disablePadding: false,
    label: "Postpaid Remaining Budget",
    sort: false,
    showInFilter: true,
  },
  {
    id: "total_viewers",
    align: "left",
    disablePadding: false,
    label: "Number Of Views",
    sort: false,
    showInFilter: true,
  },
  {
    id: "ads_total_view",
    align: "left",
    disablePadding: false,
    label: "Total Visitors",
    sort: false,
    showInFilter: true,
  },
  {
    id: "ad_type",
    align: "left",
    disablePadding: false,
    label: "Ad Type",
    sort: false,
    showInFilter: true,
    ad_type: true,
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

const DigitalAdvertisementList = () => {
  const [tabValue, setTabValue] = useState(0);
  const [loading, setloading] = useState(false);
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

  const handleApproveUnApprove = (rowData, type) => {
    setModalData({ data: rowData, type });
    setShowModal(true);
  };

  const updatedCols = useMemo(() => {
    return cols.filter((col) => (tabValue === 0 ? col.id !== "action" : col));
  }, [tabValue]);

  const changeStatus = async () => {
    setloading(true);
    try {
      const payload = new FormData();
      payload.append("id", modalData?.data?.id);
      payload.append("status", modalData?.type);
      const response = await apiService.updateAdStatus(payload);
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
    <FusePageCarded
      classes={{
        content: "flex",
        contentCard: "overflow-hidden",
        header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
      }}
      header={<CommonListHeader title={"Digital Advertisements"} />}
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
            <Tab className="h-64" label="Approved" />
            <Tab className="h-64" label="Unapproved" />
          </Tabs>

          <ListTable
            cols={updatedCols}
            key={tabValue}
            actionLength={2}
            isCheckbox={false}
            propsFilter={false}
            isRefresh={refreshTable}
            sendNotification={false}
            resetRefresh={setRefreshTable}
            onGetTableData={onGetTableData}
            resource={`digital-screen-advertisement?status=${
              tabValue === 0 ? "Approved" : "Unapproved"
            }`}
            approveAction={
              <Button
                size="small"
                color="secondary"
                variant="contained"
                onGetProps={(d) => handleApproveUnApprove(d, "Approved")}
              >
                Approve
              </Button>
            }
            // unApproveAction={
            //   <Button
            //     size="small"
            //     onGetProps={(d) => handleApproveUnApprove(d, "Rejected")}
            //   >
            //     Unapprove
            //   </Button>
            // }
          />

          {showModal && (
            <ConfirmationModal
              disable={loading}
              show={showModal}
              setShow={setShowModal}
              onSubmit={changeStatus}
              title={"Digital Screen Advertisement"}
              message={
                modalData?.type == "Rejected"
                  ? "Are you sure you want to reject this digital screen advertisement?"
                  : "Are you sure you want to approve this digital screen advertisement?"
              }
            />
          )}
        </>
      }
    />
  );
};

export default DigitalAdvertisementList;
