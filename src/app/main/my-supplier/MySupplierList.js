import FusePageCarded from "@fuse/core/FusePageCarded";
import { Create } from "@mui/icons-material";
import { Button, TextField } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import store from "app/store/index";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import hasActionPermission from "src/utils/hasActionPermission";
import { useTranslation } from "react-i18next";

const cols = [
  {
    id: "name",
    align: "left",
    disablePadding: false,
    label: "Name",
    sort: false,
    showInFilter: true,
  },
  // {
  //   id: "email",
  //   align: "left",
  //   disablePadding: false,
  //   label: "Email",
  //   sort: false,
  //   showInFilter: true,
  // },
  {
    id: "gst_no",
    align: "left",
    disablePadding: false,
    label: "GST Number",
    sort: false,
    showInFilter: true,
  },
  {
    id: "address",
    align: "left",
    disablePadding: false,
    label: "Address",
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

function MySupplierList() {
  const { t } = useTranslation("supplier")
  const navigate = useNavigate();
  const { user } = store.getState()
  const [permission, setPermission] = useState(false);
  const [tableData, setTableData] = useState(null);
  const [refreshTable, setRefreshTable] = useState(false)
  const [searchedValue, setSearchedValue] = useState('')
  const [debounceTimeout, setDebounceTimeout] = useState(null);
  const allPermissions = useSelector(({ auth }) => auth.permissions)

  const checkPermission = (childData) => {
    setPermission(childData);
  };

  function pageEditProps(rowData) {
    navigate("/apps/my-supplier/form/" + rowData?.id);
  }

  const onGetTableData = (childData) => {
    setTableData(childData);
  };

  const handleSearchSupplier = (e) => {
    if (debounceTimeout) {
      clearTimeout(debounceTimeout)
    }
    setDebounceTimeout(
      setTimeout(() => {
        setSearchedValue(e.target.value)
        setRefreshTable(true)
      }, 1000)
    )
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
          title={t("MYSUPPLIER")}
          action={"/apps/my-supplier/form"}
          navigateBack={() => navigate(-1)}
          checkPermission={checkPermission}
          visibleButton={permission}
          permission={'accounting_supplier_create'}
          download={true}
          downloadData={tableData?.data?.data}
          columns={["name", "email", "gst_no", "address", "created_at"]}
          downloadPdf={true}
        />
      }
      content={
        <div className="px-6">
          <div className="flex items-center gap-10 p-10 justify-center">
            <TextField
              label={t("SEARCHSUPPLIER")}
              type="text"
              variant="outlined"
              className="w-full"
              onChange={handleSearchSupplier}
            />
          </div>

          <ListTable
            propsFilter={true}
            isCheckbox={false}
            cols={cols}
            onGetTableData={onGetTableData}
            resource={"supplier?store_id=" + user?.data?.selected_store?.id}
            advanceSearch={searchedValue}
            isRefresh={refreshTable}
            resetRefresh={setRefreshTable}
            editRoleAction={
              hasActionPermission("accounting_supplier_update", allPermissions) ? (
                <Button
                  color="secondary"
                  variant="contained"
                  size="small"
                  onGetProps={pageEditProps}
                >
                  {t("EDIT")}
                </Button>
              ) : ""
            }
            actionLength={2}
          />
        </div>
      }
    />
  );
}

export default MySupplierList;
