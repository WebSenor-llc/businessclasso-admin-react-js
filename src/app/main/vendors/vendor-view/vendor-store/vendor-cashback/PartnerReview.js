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
    id: "comment",
    align: "left",
    disablePadding: false,
    label: "Comment",
    sort: false,
    showInFilter: true,
  },
  {
    id: "rating_average",
    align: "left",
    disablePadding: false,
    label: "Rating",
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

function PartnerReview() {
  const [tableData, setTableData] = useState(null);
  const {store_id} = useParams();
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
              title={"Partner Review's"}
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
              vendorReviewList={true}
              resource={
                "review-list?store_id=" + store_id
              }
              actionLength={2}
            />
          </div>
        }
      />
    </React.Fragment>
  );
}

export default PartnerReview;
