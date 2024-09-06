import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import { Button } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import React, { useState } from "react";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import { useSelector } from "react-redux";
import hasActionPermission from "src/utils/hasActionPermission";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

const cols = [
  {
    id: "title",
    align: "left",
    disablePadding: false,
    label: "Title",
    sort: false,
    showInFilter: false,
  },
  {
    id: "type",
    align: "left",
    disablePadding: false,
    label: "Type",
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

function CMSList() {
  const navigate = useNavigate()
  const { t } = useTranslation("cms");
  const [permission, setPermission] = useState(false);
  const [tableData, setTableData] = useState(null);
  const allPermissions = useSelector(({ auth }) => auth.permissions);

  const checkPermission = (childData) => {
    setPermission(childData);
  };

  const onGetTableData = (childData) => {
    setTableData(childData);
  };

  const pageEditProps = (rowData) => {
    navigate(`/apps/cms/form/${rowData?.id}`);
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
          title={t("CMS")}
          navigateBack={() => navigate(-1)}
          download={true}
          action={"/apps/cms/form"}
          visibleButton={true}
          downloadData={tableData?.data?.data}
          columns={["title", "type", "created_at"]}
          downloadPdf={false}
        />
      }
      content={
        <ListTable
          propsFilter={false}
          cols={cols}
          isCheckbox={false}
          sendNotification={false}
          onGetTableData={onGetTableData}
          resource={"cms"}
          actionLength={2}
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
        />
      }
      innerScroll
    />
  );
}

export default CMSList;
