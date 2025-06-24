import FusePageCarded from "@fuse/core/FusePageCarded";
import { Button } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";

const cols = [
  {
    id: "module_name",
    align: "left",
    disablePadding: false,
    label: "Module Name",
    sort: false,
    showInFilter: true,
    keyIntoLabel: true,
  },
  {
    id: "video_link",
    align: "left",
    disablePadding: false,
    label: "Video Link",
    sort: false,
    showInFilter: true,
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

const HelpVideosList = () => {
  const { t } = useTranslation("help-videos");
  const navigate = useNavigate();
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
    navigate(`/apps/help-videos/form/${rowData?.id}`);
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
          visibleButton={true}
          title={t("helpvideos")}
          navigateBack={() => navigate(-1)}
          action={"/apps/help-videos/form"}
        />
      }
      content={
        <ListTable
          propsFilter={false}
          cols={cols}
          isCheckbox={false}
          sendNotification={false}
          onGetTableData={onGetTableData}
          resource={"help-videos"}
          actionLength={2}
          editRoleAction={
            <Button
              size="small"
              color="secondary"
              variant="contained"
              onGetProps={pageEditProps}
            >
              {t("edit")}
            </Button>
          }
        />
      }
      innerScroll
    />
  );
};

export default HelpVideosList;
