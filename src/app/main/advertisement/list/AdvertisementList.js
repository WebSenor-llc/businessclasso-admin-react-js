import React, { useState } from "react";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import ListTable from "app/shared-components/table/ListTable";
import { Tooltip } from "@mui/material";
import RemoveRedEyeOutlinedIcon from "@mui/icons-material/RemoveRedEyeOutlined";
import { useNavigate } from "react-router-dom";

const cols = [
  {
    id: "campaign_name",
    align: "left",
    disablePadding: false,
    label: "Capaign Name",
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

function AdvertisementList() {
  const navigate = useNavigate()
  const [permission, setPermission] = useState(false);
  const [tableData, setTableData] = useState(null);

  const checkPermission = (childData) => {
    setPermission(childData);
  };

  const onGetTableData = (childData) => {
    setTableData(childData);
  };

  function pageViewProps(rowData) {
    navigate('/apps/advertisement/report/' + rowData?.id)
  }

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
            <CommonListHeader title={"Advertisements"} />
          </React.Fragment>
        }
        content={
          <div className="px-6">
            <ListTable
              propsFilter={true}
              isCheckbox={false}
              cols={cols}
              onGetTableData={onGetTableData}
              resource={"advertisement?status=Publish"}
              actionLength={2}
              viewRowData={
                <Tooltip title="View Ad Reports">
                  <RemoveRedEyeOutlinedIcon
                    id="view"
                    className="cursor-pointer text-gray-800"
                    onGetProps={pageViewProps}
                  />
                </Tooltip>
              }
            />
          </div>
        }
      />
    </React.Fragment>
  );
}

export default AdvertisementList;
