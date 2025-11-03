import FusePageCarded from "@fuse/core/FusePageCarded";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import store from "app/store/index";
import PendingSell from "./tabs/pending/PendingSell";
import { Tabs, Tab } from "@mui/material";
import DraftSell from "./tabs/draft/DraftSell";
import SubmittedSell from "./tabs/submitted/SubmittedSell";
import CompletedSell from "./tabs/completed/CompletedSell";
import { useTranslation } from "react-i18next";
import QuickSaleList from "../../quick-sale/list/QuickSaleList";

function TotalSaleList() {
  const { t } = useTranslation("manage-sale");
  const navigate = useNavigate();
  const { user } = store.getState();
  const [childTab, setChildTab] = useState(0);
  const [parentTab, setParentTab] = useState(0);
  const [permission, setPermission] = useState(false);

  const checkPermission = (childData) => {
    setPermission(childData);
  };

  function handleChangeTab(event, value) {
    setChildTab(value);
  }

  function handleChangeParentTab(event, value) {
    setParentTab(value);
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
          title={"Sale List"}
          action="/apps/quick-sale/form"
          navigateBack={() => navigate(-1)}
          checkPermission={checkPermission}
          visibleButton={permission}
        />
      }
      content={
        <div className="px-6">
          {/* <Tabs
            value={parentTab}
            onChange={handleChangeParentTab}
            indicatorColor="secondary"
            textColor="secondary"
            variant="scrollable"
            scrollButtons="auto"
            classes={{ root: "w-full h-64 border-b-1" }}
          >
            <Tab className="h-64" label={"Accounting"} />
            <Tab className="h-64" label={"Quick"} />
          </Tabs> */}

          {parentTab === 0 && <CompletedSell t={t} />}
          {/* {parentTab === 1 && <QuickSaleList />} */}
        </div>
      }
    />
  );
}

export default TotalSaleList;
