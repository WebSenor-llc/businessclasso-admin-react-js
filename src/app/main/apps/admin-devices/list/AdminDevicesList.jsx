import FusePageCarded from "@fuse/core/FusePageCarded";
import ListTable from "app/shared-components/table/ListTable";
import { useState } from "react";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";

const cols = [
  {
    id: "created_at",
    align: "left",
    disablePadding: false,
    label: "Requested At",
    sort: false,
    showInFilter: true,
  },
];

const AdminDevicesList = () => {
  const [permission, setPermission] = useState(false);
  const [tableData, setTableData] = useState(null);

  const checkPermission = (childData) => {
    setPermission(childData);
  };

  const onGetTableData = (childData) => {
    setTableData(childData);
  };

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
          propsFilter={true}
          isCheckbox={false}
          resource={"admin-devices"}
          onGetTableData={onGetTableData}
        />
      }
    />
  );
};

export default AdminDevicesList;
