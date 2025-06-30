import FusePageCarded from "@fuse/core/FusePageCarded";
import ListTable from "app/shared-components/table/ListTable";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";

const cols = [
  {
    id: "duration",
    align: "left",
    disablePadding: false,
    label: "Duration",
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
];

const RecordedDuration = () => {
  const { id } = useParams();
  const { t } = useTranslation("digital-screen");
  const [tableData, setTableData] = useState(null);
  const [permission, setPermission] = useState(false);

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
      header={<CommonListHeader title={t("viewRecordedDurations")} />}
      content={
        <ListTable
          cols={cols}
          actionLength={2}
          isCheckbox={false}
          propsFilter={false}
          sendNotification={false}
          onGetTableData={onGetTableData}
          resource={`digital-screen-duration/${id}`}
        />
      }
    />
  );
};

export default RecordedDuration;
