import FusePageCarded from "@fuse/core/FusePageCarded";
import ListTable from "app/shared-components/table/ListTable";
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";

const cols = [
  {
    id: "user.name",
    align: "left",
    disablePadding: false,
    label: "User Name",
    sort: false,
    showInFilter: true,
  },
  {
    id: "reference_user.name",
    align: "left",
    disablePadding: false,
    label: "Reference Name",
    sort: false,
    showInFilter: true,
  },
  {
    id: "amount",
    align: "left",
    disablePadding: false,
    label: "Cashback",
    sort: false,
    showInFilter: true,
  },
  {
    id: "other_model",
    align: "left",
    disablePadding: false,
    label: "Other Model",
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
    id: "remark",
    align: "left",
    disablePadding: false,
    label: "Remark",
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

function CustomerCommission() {
  const [tableData, setTableData] = useState(null);
  const {customer_id} = useParams();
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
              title={"Customer Commission"}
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
              resource={"promoter-commission?id=" + customer_id + "&commission_type=Advertisement"}
              actionLength={2}
            />
          </div>
        }
      />
    </React.Fragment>
  );
}

export default CustomerCommission;
