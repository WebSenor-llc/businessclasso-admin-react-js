import React, { useState } from "react";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import ListTable from "app/shared-components/table/ListTable";
import { useNavigate } from "react-router-dom";
import { Create } from "@mui/icons-material";

const cols = [
  {
    id: "campaign_name",
    align: "left",
    disablePadding: false,
    label: "Capaign Name",
    sort: false,
    showInFilter: true,
  },
  {
    id: "advertisement_type",
    align: "left",
    disablePadding: false,
    label: "Advertisement Type",
    sort: false,
    showInFilter: true,
  },
  {
    id: "ads_create_for",
    align: "left",
    disablePadding: false,
    label: "Ad Create For",
    sort: false,
    showInFilter: true,
  },
  {
    id: "remaining_budget",
    align: "left",
    disablePadding: false,
    label: "Remaining Budget",
    sort: false,
    showInFilter: true,
  },
  {
    id: "postpaid_budget",
    align: "left",
    disablePadding: false,
    label: "Postpaid Budget",
    sort: false,
    showInFilter: true,
  },
  {
    id: "postpaid_remaining_budget",
    align: "left",
    disablePadding: false,
    label: "Postpaid Remaining Budget",
    sort: false,
    showInFilter: true,
  },
  {
    id: "ad_type",
    align: "left",
    disablePadding: false,
    label: "Ad Type",
    sort: false,
    showInFilter: true,
  },
  {
    id: "action",
    align: "left",
    disablePadding: false,
    label: "Action",
    sort: false,
    isAction: true,
    showInFilter: false,
  },
];

function DraftAdsList() {
  const navigate = useNavigate();
  const [permission, setPermission] = useState(false);
  const [tableData, setTableData] = useState(null);
  const [tabValue, setTabValue] = useState(0);

  function handleChangeTab(event, value) {
    setTabValue(value);
  }

  const checkPermission = (childData) => {
    setPermission(childData);
  };

  function pageEditProps(rowData) {
    if (rowData?.vendor_id) {
      navigate("/apps/create-ad-for-vendor/form/" + rowData.id);
    } else if (rowData?.advertisement_type == 'Flash') {
      navigate("/apps/create-flash-ad/form/" + rowData.id);
    } else {
      navigate("/apps/create-ad-for-admin/form/" + rowData.id);
    }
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
            <CommonListHeader title={"Draft Advertisement"} />
          </React.Fragment>
        }
        content={
          <div className="px-6">
            <ListTable
              propsFilter={true}
              cols={cols}
              onGetTableData={onGetTableData}
              resource={"advertisement?status=Draft"}
              editRoleAction={
                <Create
                  id="edit"
                  className="cursor-pointer text-gray-800"
                  onGetProps={pageEditProps}
                />
              }
              actionLength={2}
            />
          </div>
        }
      />
    </React.Fragment>
  );
}

export default DraftAdsList;
