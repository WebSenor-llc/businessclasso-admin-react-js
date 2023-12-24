import FusePageCarded from "@fuse/core/FusePageCarded";
import ListTable from "app/shared-components/table/ListTable";
import React, { useState } from "react";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import { useNavigate } from "react-router-dom"
import { Button } from "@mui/material";
import { useSelector } from "react-redux";
import hasActionPermission from "src/utils/hasActionPermission";

const cols = [
  {
    id: "name",
    align: "left",
    disablePadding: false,
    label: "Name",
    sort: false,
    showInFilter: true,
  },
  // {
  //   id: "email",
  //   align: "left",
  //   disablePadding: false,
  //   label: "Email",
  //   sort: false,
  //   showInFilter: true,
  // },
  {
    id: "mobile",
    align: "left",
    disablePadding: false,
    label: "Mobile",
    sort: false,
    showInFilter: true,
  },
  {
    id: "created_at",
    align: "left",
    disablePadding: false,
    label: "Created On",
    sort: false,
    showInFilter: false,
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
    id: "action",
    align: "left",
    disablePadding: false,
    label: "Action",
    sort: false,
    isAction: true,
    showInFilter: false,
  },
];

function AdminUsersList(props) {
  const navigate = useNavigate()
  const [tableData, setTableData] = useState(null);
  const [permission, setPermission] = useState(false);
  const allPermissions = useSelector(({ auth }) => auth.permissions)

  function pageEditProps(rowData) {
    navigate("/apps/update-admin-role/" + rowData.id);
  }

  const checkPermission = (childData) => {
    setPermission(childData);
  };

  const onGetTableData = (childData) => {
    setTableData(childData);
  };

  return (
    <React.Fragment>
      <FusePageCarded
        classes={{
          content: "flex",
          contentCard: "overflow-hidden",
          header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
        }}
        header={
          <React.Fragment>
            <CommonListHeader
              title={"Admin Users"}
              action={"/apps/admin-role/form"}
              navigateBack={() => { navigate(-1) }}
              checkPermission={checkPermission}
              visibleButton={permission}
              permission={'admin_user_create'}
              download={hasActionPermission("admin_users_export_data", allPermissions) ? true : false}
              downloadData={tableData?.data?.data}
              columns={["name", "mobile", "created_at", "status"]}
              downloadPdf={true}
            />
          </React.Fragment>
        }
        content={
          <ListTable
            propsFilter={true}
            cols={cols}
            isCheckbox={false}
            onGetTableData={onGetTableData}
            resource={"admin-user?user_type=admin"}
            editRoleAction={
              hasActionPermission('admin_user_update', allPermissions) ? (
                <Button
                  size="small"
                 className="primary-color"
                  variant="contained"
                  onGetProps={pageEditProps}
                >
                  Edit
                </Button>
              ) : ""
            }
            actionLength={2}
          />
        }
        innerScroll
      />
    </React.Fragment>
  );
}

export default AdminUsersList;
