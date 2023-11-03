import FusePageCarded from "@fuse/core/FusePageCarded";
import { Create } from "@mui/icons-material";
import ListTable from "app/shared-components/table/ListTable";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import { Button } from "@mui/material"
import { useTranslation } from "react-i18next";

const cols = [
  {
    id: "title",
    align: "left",
    disablePadding: false,
    label: "Title",
    sort: false,
    showInFilter: true,
  },
  {
    id: "name",
    align: "left",
    disablePadding: false,
    label: "Name",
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

function Role(props) {
  const navigate = useNavigate();
  const {t}=useTranslation('role');
  const [permission, setPermission] = useState(false);
  const [tableData, setTableData] = useState(null);

  function pageEditProps(rowData) {
    navigate("/apps/update-role/" + rowData.id);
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
            <CommonListHeader title={t("ROLES")} action={"/apps/role/form"} navigateBack={()=>{navigate(-1)}}/>
          </React.Fragment>
        }
        content={
          <ListTable
            propsFilter={true}
            // permissions={allPermissions}
            cols={cols}
            isCheckbox={false}
            onGetTableData={onGetTableData}
            resource={"role"}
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
        innerScroll
      />
    </React.Fragment>
  );
}

export default Role;
