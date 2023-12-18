import React, { useState } from "react";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import ListTable from "app/shared-components/table/ListTable";
import { useNavigate } from "react-router-dom";

const cols = [
  {
    id: "campaign_name",
    align: "left",
    disablePadding: false,
    label: "Campaign Name",
    sort: false,
    showInFilter: true,
  },
  {
    id: "remaining_budget",
    align: "left",
    disablePadding: false,
    label: "Remaining Budget",
    sort: false,
    showInFilter: true,
  },
  {
    id: "postpaid_budget",
    align: "left",
    disablePadding: false,
    label: "Postpaid Budget",
    sort: false,
    showInFilter: true,
  },
  {
    id: "postpaid_remaining_budget",
    align: "left",
    disablePadding: false,
    label: "Postpaid Remaining Budget",
    sort: false,
    showInFilter: true,
  },
  {
    id: "ad_type",
    align: "left",
    disablePadding: false,
    label: "Ad Type",
    sort: false,
    showInFilter: true,
  },
];

function AdHistoryList() {
  const [permission, setPermission] = useState(false);
  const [tableData, setTableData] = useState(null);
  const navigate = useNavigate();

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
              title={"Advertisement History"}
              navigateBack={() => {
                navigate(-1);
              }}
              download={true}
              downloadData={tableData?.data?.data}
              columns={["campaign_name", "remaining_budget", "postpaid_budget", "postpaid_remaining_budget", "ad_type"]}
              downloadPdf={true}
            />
          </React.Fragment>
        }
        content={
          <div className="px-6">
            <ListTable
              propsFilter={true}
              isCheckbox={false}
              cols={cols}
              onGetTableData={onGetTableData}
              resource={"advertisement?status=Unpublish"}
              actionLength={2}
            />
          </div>
        }
      />
    </React.Fragment>
  );
}

export default AdHistoryList;
