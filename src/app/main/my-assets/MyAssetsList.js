import FusePageCarded from "@fuse/core/FusePageCarded";
import { Create } from "@mui/icons-material";
import ListTable from "app/shared-components/table/ListTable";
import store from "app/store/index";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import AssetsAnalytics from "./AssetsAnalytics";
import { Button } from "@mui/material";
import SettleAssetsModal from "./SettleAssetsModal";
import { useSelector } from "react-redux";
import hasActionPermission from "src/utils/hasActionPermission";
import { useTranslation } from "react-i18next";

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
    id: "assets_type",
    align: "left",
    disablePadding: false,
    label: "Type",
    sort: false,
    showInFilter: true,
    formatTitle: true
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
    id: "date",
    align: "left",
    disablePadding: false,
    label: "Migration Date",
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

function MyAssetsList() {
  const { t } = useTranslation("my-assets")
  const navigate = useNavigate();
  const { user } = store.getState()
  const [modalData, setModalData] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [permission, setPermission] = useState(false);
  const [tableData, setTableData] = useState(null);
  const [isRefresh, setIsRefresh] = useState(false)
  const allPermissions = useSelector(({ auth }) => auth.permissions);

  const checkPermission = (childData) => {
    setPermission(childData);
  };

  const onGetTableData = (childData) => {
    setTableData(childData);
  };

  function pageEditProps(rowData) {
    setModalData(rowData)
    setShowModal(true)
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
          title={t("MYASSETS")}
          action={"/apps/my-assets/form"}
          navigateBack={() => navigate(-1)}
          checkPermission={checkPermission}
          visibleButton={permission}
          permission={"partner_assets_create"}
        />
      }
      content={
        <div className="px-6">
          <AssetsAnalytics />

          <ListTable
            propsFilter={true}
            isCheckbox={true}
            cols={cols}
            onGetTableData={onGetTableData}
            isRefresh={isRefresh}
            resetRefresh={setIsRefresh}
            resource={"vendor/asset?store_id=" + user?.data?.selected_store?.id}
            settleLiability={
              hasActionPermission("partner_assets_settle", allPermissions) ? (
                <Button
                  size="small"
                  color="secondary"
                  variant="contained"
                  onGetProps={pageEditProps}
                >
                  {t("SETTLEASSETS")}
                </Button>
              ) : ""
            }
          />

          {showModal && (
            <SettleAssetsModal
              t={t}
              data={modalData}
              showModal={showModal}
              setShowModal={setShowModal}
              setIsRefresh={setIsRefresh}
            />
          )}
        </div>
      }
    />
  );
}

export default MyAssetsList;
