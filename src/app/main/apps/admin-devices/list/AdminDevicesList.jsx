import FusePageCarded from "@fuse/core/FusePageCarded";
import { Button } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import { showMessage } from "app/store/fuse/messageSlice";
import store from "app/store/index";
import { useState } from "react";
import ConfirmationModal from "src/app/common/common-action-modal/ConfirmationModal";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import apiService from "src/app/services/apiService/apiService";

const cols = [
  {
    id: "ip_address",
    align: "left",
    disablePadding: false,
    label: "IP Address",
    sort: false,
    showInFilter: true,
  },
  {
    id: "approved",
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
    label: "Requested At",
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

const AdminDevicesList = () => {
  const [loading, setloading] = useState(false);
  const [tableData, setTableData] = useState(null);
  const [modalData, setModalData] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [permission, setPermission] = useState(false);
  const [refreshTable, setRefreshTable] = useState(false);

  const checkPermission = (childData) => {
    setPermission(childData);
  };

  const onGetTableData = (childData) => {
    setTableData(childData);
  };

  const openApproveModal = (rowData, type) => {
    setModalData({ data: rowData, type });
    setShowModal(true);
  };

  const onSubmit = async () => {
    const formData = new FormData();
    formData.append("_method", "PUT");
    formData.append("status", modalData?.type === "approve" ? 1 : 0);
    setloading(true);

    try {
      const response = await apiService.updateAdminDevice(
        modalData?.data?.id,
        formData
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
    <>
      <FusePageCarded
        innerScroll
        classes={{
          content: "flex",
          contentCard: "overflow-hidden",
          header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
        }}
        header={<CommonListHeader title={"Admin Devices"} />}
        content={
          <ListTable
            cols={cols}
            isAdminDeviceList
            propsFilter={true}
            isCheckbox={false}
            isRefresh={refreshTable}
            resource={"admin-devices"}
            resetRefresh={setRefreshTable}
            onGetTableData={onGetTableData}
            deleteRowDataAction={
              <Button
                size="small"
                onGetProps={(v) => openApproveModal(v, "unapprove")}
              >
                Unapprove
              </Button>
            }
            editRoleAction={
              <Button
                size="small"
                color="success"
                variant="contained"
                onGetProps={(v) => openApproveModal(v, "approve")}
              >
                Approve
              </Button>
            }
          />
        }
      />

      {showModal && (
        <ConfirmationModal
          show={showModal}
          disable={loading}
          onSubmit={onSubmit}
          setShow={setShowModal}
          title={"Confirmation"}
          message={`Are you sure you want to ${modalData?.type} this device?`}
        />
      )}
    </>
  );
};

export default AdminDevicesList;
