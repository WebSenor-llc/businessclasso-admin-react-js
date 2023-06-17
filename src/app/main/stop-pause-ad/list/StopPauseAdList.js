import React, { useState } from "react";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import ListTable from "app/shared-components/table/ListTable";
import { Tab, Tabs } from "@mui/material";
import { Box } from "@mui/system";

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
];

function StopPauseAdList() {
  const [permission, setPermission] = useState(false);
  const [tableData, setTableData] = useState(null);
  const [tabValue, setTabValue] = useState(0);

  function handleChangeTab(event, value) {
    setTabValue(value);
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
            <CommonListHeader title={"Stop And Pause"} />
          </React.Fragment>
        }
        content={
          <div className="w-full p-12 pt-16 sm:pt-24 lg:ltr:pr-0 lg:rtl:pl-0">
            <Tabs
              value={tabValue}
              onChange={handleChangeTab}
              indicatorColor="secondary"
              textColor="inherit"
              variant="scrollable"
              scrollButtons={false}
              className="w-full px-24 -mx-4 min-h-40"
              classes={{
                indicator: "flex justify-center bg-transparent w-full h-full",
              }}
              TabIndicatorProps={{
                children: (
                  <Box
                    sx={{ bgcolor: "text.disabled" }}
                    className="w-full h-full rounded-full opacity-20"
                  />
                ),
              }}
            >
              <Tab
                className="text-14 font-semibold min-h-40 min-w-64 mx-4 px-12"
                disableRipple
                label="Stop"
              />
              <Tab
                className="text-14 font-semibold min-h-40 min-w-64 mx-4 px-12"
                disableRipple
                label="Pause"
              />
            </Tabs>

            {tabValue === 0 && (
              <div className="px-6">
                <ListTable
                  propsFilter={true}
                  isCheckbox={false}
                  cols={cols}
                  onGetTableData={onGetTableData}
                  resource={"advertisement?status=Stop"}
                  actionLength={2}
                />
              </div>
            )}

            {tabValue === 1 && (
              <div className="px-6">
                <ListTable
                  propsFilter={true}
                  isCheckbox={false}
                  cols={cols}
                  onGetTableData={onGetTableData}
                  resource={"advertisement?status=Pause"}
                  actionLength={2}
                />
              </div>
            )}
          </div>
        }
      />
    </React.Fragment>
  );
}

export default StopPauseAdList;
