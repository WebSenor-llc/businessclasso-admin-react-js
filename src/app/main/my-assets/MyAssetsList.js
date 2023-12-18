import FusePageCarded from "@fuse/core/FusePageCarded";
import { Create } from "@mui/icons-material";
import ListTable from "app/shared-components/table/ListTable";
import store from "app/store/index";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import AssetsAnalytics from "./AssetsAnalytics";
import { Button } from "@mui/material";
import { useSelector } from "react-redux";
import hasActionPermission from "src/utils/hasActionPermission";

const cols = [
  {
    id: "assets_name",
    align: "left",
    disablePadding: false,
    label: "Asset Name",
    sort: false,
    showInFilter: true,
  },
  {
    id: "amount",
    align: "left",
    disablePadding: false,
    label: "Amount",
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
    id: "ledger_type",
    align: "left",
    disablePadding: false,
    label: "Ledger Type",
    sort: false,
    showInFilter: true,
  },
  {
    id: "created_at",
    align: "left",
    disablePadding: false,
    label: "Created At",
    sort: false,
    showInFilter: true,
  },
];

function MyAssetsList() {
  const navigate = useNavigate();
  const { user } = store.getState()
  const [permission, setPermission] = useState(false);
  const [tableData, setTableData] = useState(null);
  const allPermissions = useSelector(({ auth }) => auth.permissions)

  const checkPermission = (childData) => {
    setPermission(childData);
  };

  function pageEditProps(rowData) {
    navigate("/apps/my-assets/form/" + rowData?.id);
  }

  const onGetTableData = (childData) => {
    setTableData(childData);
  };

  return (
    <FusePageCarded
      classes={{
        content: "flex",
        contentCard: "overflow-hidden",
        header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
      }}
      header={
        <CommonListHeader
          title={"My Assets"}
          action={"/apps/my-assets/form"}
          navigateBack={() => navigate(-1)}
          checkPermission={checkPermission}
          visibleButton={permission}
          permission={'accounting_assets_create'}
          download={true}
          downloadData={tableData?.data?.data}
          columns={["assets_name", "amount", "type", "ledger_type", "created_at"]}
          downloadPdf={true}
        />
      }
      content={
        < div className="px-6" >
          <AssetsAnalytics />

          <ListTable
            propsFilter={true}
            isCheckbox={false}
            cols={cols}
            onGetTableData={onGetTableData}
            resource={"asset?store_id=" + user?.data?.selected_store_id}
            editRoleAction={
              hasActionPermission("accounting_assets_update", allPermissions) ? (
                <Button
                  size="small"
                  variant="contained"
                  color="secondary"
                  onGetProps={pageEditProps}
                >
                  Edit
                </Button>
              ) : ""
            }
            actionLength={2}
          />
        </div >
      }
    />
  );
}

export default MyAssetsList;
