import FusePageCarded from "@fuse/core/FusePageCarded";
import ListTable from "app/shared-components/table/ListTable";
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";

const cols = [
  {
    id: "sale.customer_name",
    align: "left",
    disablePadding: false,
    label: "Customer Name",
    sort: false,
    showInFilter: true,
  },
  {
    id: "cashback",
    align: "left",
    disablePadding: false,
    label: "Cashback",
    sort: false,
    showInFilter: true,
  },
  {
    id: "type",
    align: "left",
    disablePadding: false,
    label: "Type",
    sort: false,
    showInFilter: true,
  },
  {
    id: "status",
    align: "left",
    disablePadding: false,
    label: "Status",
    sort: false,
    showInFilter: true,
  },
  {
    id: "created_at",
    align: "left",
    disablePadding: false,
    label: "Date",
    sort: false,
    showInFilter: true,
  },
];

const VendorPendingCashback = () => {
  const [tableData, setTableData] = useState(null);
  const { store_id } = useParams();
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
              title={"Partner Pending Cashback"}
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
              resource={"pending-cashback-list?store_id=" + store_id}
              actionLength={2}
            />
          </div>
        }
      />
    </React.Fragment>
  );
};

export default VendorPendingCashback;
