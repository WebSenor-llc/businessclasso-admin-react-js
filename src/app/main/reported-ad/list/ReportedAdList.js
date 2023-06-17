import React, { useState } from "react";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import ListTable from "app/shared-components/table/ListTable";

const cols = [{}];

function ReportedAdList() {
  const [permission, setPermission] = useState(false);
  const [tableData, setTableData] = useState(null);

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
            <CommonListHeader title={"Reported Advertisements"} />
          </React.Fragment>
        }
        content={
          <div className="px-6">
            {/* <ListTable
            propsFilter={true}
            isCheckbox={false}
            cols={cols}
            onGetTableData={onGetTableData}
            resource={"advertisement?status=Reported"}
            actionLength={2}
          /> */}
          </div>
        }
      />
    </React.Fragment>
  );
}

export default ReportedAdList;
