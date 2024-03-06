import FusePageCarded from "@fuse/core/FusePageCarded";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import { Tabs, Tab } from "@mui/material";
import store from "app/store/index";
import { useSelector } from "react-redux";
import SettledPurchaseList from "./list-tabs/SettledPurchaseList";
import UnsettledPurchaseList from "./list-tabs/UnsettledPurchaseList";
import { useTranslation } from "react-i18next";

function PurchaseList() {
  const { t } = useTranslation("purchase")
  const navigate = useNavigate();
  const { user } = store.getState()
  const [tabValue, setTabValue] = useState(0);
  const [permission, setPermission] = useState(false);
  const allPermissions = useSelector(({ auth }) => auth.permissions);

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
          title={t("PURCHASE")}
          action={"/apps/manage-purchase/form"}
          navigateBack={() => navigate(-1)}
          checkPermission={checkPermission}
          visibleButton={permission}
          permission={"accounting_purchase_create"}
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
              label={t("PURCHASELIST")}
            />
            <Tab
              className="h-64"
              label={t("UNSETTLEDPURCHASE")}
            />
          </Tabs>

          {tabValue == 0 && <SettledPurchaseList t={t} user={user} allPermissions={allPermissions} />}
          {tabValue == 1 && <UnsettledPurchaseList t={t} user={user} allPermissions={allPermissions} />}
        </div>
      }
    />
  );
}

export default PurchaseList;
