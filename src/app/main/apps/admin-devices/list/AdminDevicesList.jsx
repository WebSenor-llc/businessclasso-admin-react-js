import FusePageCarded from "@fuse/core/FusePageCarded";
import { Button } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import { useState } from "react";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";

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
  const [tableData, setTableData] = useState(null);
  const [permission, setPermission] = useState(false);
  const [refreshTable, setRefreshTable] = useState(false);

  const checkPermission = (childData) => {
    setPermission(childData);
  };

  const onGetTableData = (childData) => {
    setTableData(childData);
  };

  const openApproveModal = (rowData) => {};

  return (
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
          actionLength={2}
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
              value="legacy"
              variant="contained"
              className="primary-color rounded-md float-left h-32 mx-4 mt-16 mb-16 text-white normal-case whitespace-no-wrap"
            >
              Delete
            </Button>
          }
          editRoleAction={
            <Button
              size="small"
              color="success"
              variant="contained"
              onGetProps={(v) => openApproveModal(v)}
            >
              Approve
            </Button>
          }
        />
      }
    />
  );
};

export default AdminDevicesList;
