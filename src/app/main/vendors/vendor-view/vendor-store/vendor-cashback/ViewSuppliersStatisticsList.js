import FusePageCarded from "@fuse/core/FusePageCarded";
import ListTable from "app/shared-components/table/ListTable";
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";

const cols = [
  {
    id: "name",
    align: "left",
    disablePadding: false,
    label: "Supplier Name",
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

const ViewSuppliersStatisticsList = () => {
  const [tableData, setTableData] = useState(null);
  const location = useLocation();
  const store_id = location?.state?.store_id;
  const navigate = useNavigate();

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
              title={"Partner Suppliers"}
              navigateBack={() => {
                navigate(-1);
              }}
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
              resource={"supplier-list-by-store?store_id=" + store_id}
              actionLength={2}
            />
          </div>
        }
      />
    </React.Fragment>
  );
};

export default ViewSuppliersStatisticsList