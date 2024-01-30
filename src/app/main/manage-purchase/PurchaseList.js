import FusePageCarded from "@fuse/core/FusePageCarded";
import React, { useState } from "react";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Tabs, Tab } from "@mui/material";
import SettledPurchaseList from "./list-tabs/SettledPurchaseList";
import UnsettledPurchaseList from "./list-tabs/UnsettledPurchaseList";
import store from "app/store/index";

function PurchaseList() {
  const navigate = useNavigate();
  const { user } = store.getState()
  const [tabValue, setTabValue] = useState(0);
  const [permission, setPermission] = useState(false);
  const allPermissions = useSelector(({ auth }) => auth.permissions)

  const checkPermission = (childData) => {
    setPermission(childData);
  };

  function handleChangeTab(event, value) {
    setTabValue(value);
  }

  return (
    <FusePageCarded
      classes={{
        content: "flex",
        contentCard: "overflow-hidden",
        header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
      }}
      header={
        <CommonListHeader
          title={"Purchase"}
          action={"/apps/manage-purchase/form"}
          navigateBack={() => navigate(-1)}
          checkPermission={checkPermission}
          visibleButton={permission}
          permission={'accounting_purchase_create'}
          // download={true}
          // downloadData={tableData?.data?.data}
          // columns={["supplier.name", "invoice_no", "purchase_paid", "purchase_status", "payment_status", "delivery_status", "created_at"]}
          // downloadPdf={true}
        />
      }
      content={
        <div className="px-6">
          <Tabs
            value={tabValue}
            onChange={handleChangeTab}
            indicatorColor="secondary"
            textColor="secondary"
            variant="scrollable"
            scrollButtons="auto"
            classes={{ root: "w-full h-64 border-b-1" }}
          >
            <Tab
              className="h-64"
              label="Purchase List"
            />
            <Tab
              className="h-64"
              label="Unsettled Purchase"
            />
          </Tabs>

          {tabValue == 0 && <SettledPurchaseList user={user} allPermissions={allPermissions} />}
          {tabValue == 1 && <UnsettledPurchaseList user={user} allPermissions={allPermissions} />}
        </div>
      }
    />
  );
}

export default PurchaseList;
