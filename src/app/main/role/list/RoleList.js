import FusePageCarded from "@fuse/core/FusePageCarded";
import ListTable from "app/shared-components/table/ListTable";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import { Button } from "@mui/material"
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import hasActionPermission from "src/utils/hasActionPermission";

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
  const { t } = useTranslation('role');
  const [tableData, setTableData] = useState(null);
  const [permission, setPermission] = useState(false);
  const allPermissions = useSelector(({ auth }) => auth.permissions);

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
    <FusePageCarded
      classes={{
        content: "flex",
        contentCard: "overflow-hidden",
        header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
      }}
      header={
        <CommonListHeader
          title={t("ROLES")}
          action={"/apps/role/form"}
          navigateBack={() => { navigate(-1) }}
          checkPermission={checkPermission}
          visibleButton={permission}
          permission={'admin_role_create'}
          download={hasActionPermission("admin_role_export_data", allPermissions) ? true : false}
          downloadData={tableData?.data?.data}
          columns={["title", "name"]}
          downloadPdf={true}
        />
      }
      content={
        <ListTable
          propsFilter={true}
          cols={cols}
          isCheckbox={false}
          onGetTableData={onGetTableData}
          resource={"role"}
          editRoleAction={
            hasActionPermission('admin_role_update', allPermissions) ? (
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
  );
}

export default Role;
