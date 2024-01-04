import FusePageCarded from "@fuse/core/FusePageCarded";
import { Tab, Tabs } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";

const cols = [
  {
    id: "name",
    align: "left",
    disablePadding: false,
    label: "Customer Name",
    sort: false,
    showInFilter: true,
  },
  {
    id: "mobile",
    align: "left",
    disablePadding: false,
    label: "Mobile Number",
    sort: false,
    showInFilter: true,
  },
];

const cols1 = [
  {
    id: "name",
    align: "left",
    disablePadding: false,
    label: "Customer Name",
    sort: false,
    showInFilter: true,
  },
  {
    id: "phone",
    align: "left",
    disablePadding: false,
    label: "Mobile Number",
    sort: false,
    showInFilter: true,
  },
];


const ViewCustomerStatisticsList = () => {
  const [tableData, setTableData] = useState(null);
  const location = useLocation();
  const [tabValue, setTabValue] = useState(0);
  const store_id = location?.state?.store_id;
  const navigate = useNavigate();

  function handleChangeTab(event, value) {
    setTabValue(value);
  }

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
              title={"Partner Customers"}
              navigateBack={() => {
                navigate(-1);
              }}
            />
          </React.Fragment>
        }
        content={
          <React.Fragment>
            <Tabs
              value={tabValue}
              onChange={handleChangeTab}
              indicatorColor="secondary"
              textColor="secondary"
              variant="scrollable"
              scrollButtons="auto"
              classes={{ root: "w-full h-64 border-b-1" }}
            >
              <Tab className="h-64" label="Registered User" />
              <Tab className="h-64" label="Non Registered User" />
            </Tabs>

            {tabValue === 0 && (
              <div className="px-6">
                <ListTable
                  propsFilter={true}
                  isCheckbox={false}
                  cols={cols}
                  onGetTableData={onGetTableData}
                  resource={
                    "store-customer-list?user_type=register&store_id=" +
                    store_id
                  }
                  actionLength={2}
                />
              </div>
            )}
            {tabValue === 1 && (
              <div className="px-6">
                <ListTable
                  propsFilter={true}
                  isCheckbox={false}
                  cols={cols1}
                  onGetTableData={onGetTableData}
                  resource={
                    "store-customer-list?user_type=non-register&store_id=" +
                    store_id
                  }
                  actionLength={2}
                />
              </div>
            )}
          </React.Fragment>
        }
      />
    </React.Fragment>
  );
};

export default ViewCustomerStatisticsList;
