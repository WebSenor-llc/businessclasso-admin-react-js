import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import { useState } from "react";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import PublishedAdList from "./tabs/PublishedAdList";
import { Tab, Tabs } from "@mui/material";
import DraftAdList from "./tabs/DrafAdList";
import UnpublishedAdList from "./tabs/UnPublishedAdList";

function AdvertisementList() {
  const [tabValue, setTabValue] = useState(0);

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
        <CommonListHeader title={"Advertisements"} />
      }
      content={
        <div>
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
              label="Published Ad"
            />
            <Tab
              className="h-64"
              label="Draft Ad"
            />
            <Tab
              className="h-64"
              label="Unpublished Ad"
            />
          </Tabs>


          <div className="px-6">
            {tabValue == 0 && (
              <PublishedAdList />
            )}

            {tabValue == 1 && (
              <DraftAdList />
            )}

            {tabValue == 2 && (
              <UnpublishedAdList />
            )}
          </div>
        </div>
      }
    />
  );
}

export default AdvertisementList;
