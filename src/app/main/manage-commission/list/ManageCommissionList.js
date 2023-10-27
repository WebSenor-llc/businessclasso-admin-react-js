import React, { useState } from "react";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import { Create } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import ListTable from "app/shared-components/table/ListTable";
import { Button } from "@mui/material";

const cols = [
  {
    id: "action_type",
    align: "left",
    disablePadding: false,
    label: "Action Type",
    sort: false,
    showInFilter: true,
  },
  {
    id: "amount",
    align: "left",
    disablePadding: false,
    label: "Amount",
    sort: false,
    showInFilter: true,
  },
  {
    id: "commission",
    align: "left",
    disablePadding: false,
    label: "Commission",
    sort: false,
    showInFilter: true,
  },
  {
    id: "admin_fee",
    align: "left",
    disablePadding: false,
    label: "Admin Fee",
    sort: false,
    showInFilter: true,
  },
  {
    id: "other_fee",
    align: "left",
    disablePadding: false,
    label: "Other Fee",
    sort: false,
    showInFilter: true,
  },
  {
    id: "created_at",
    align: "left",
    disablePadding: false,
    label: "Created On",
    sort: false,
    showInFilter: true,
  },
  {
    id: "status",
    align: "left",
    disablePadding: false,
    label: "Active",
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

function ManageCommissionList() {
  const navigate = useNavigate();
  const [permission, setPermission] = useState(false);
  const [tableData, setTableData] = useState(null);

  function pageEditProps(rowData) {
    navigate("/apps/update-manage-commission/" + rowData?.id);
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
              title={"Manage Commission"}
              action={"/apps/manage-commission/form"}
            />
          </React.Fragment>
        }
        content={
          <ListTable
            propsFilter={true}
            isCheckbox={false}
            cols={cols}
            onGetTableData={onGetTableData}
            resource={"master-commission"}
            editRoleAction={
              <Button
                size="small"
                color="secondary"
                variant="contained"
                onGetProps={pageEditProps}
              >
                Edit
              </Button>
            }
            actionLength={2}
          />
        }
      />
    </React.Fragment>
  );
}

export default ManageCommissionList;
