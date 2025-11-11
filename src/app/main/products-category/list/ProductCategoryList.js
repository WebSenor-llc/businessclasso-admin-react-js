import FusePageCarded from "@fuse/core/FusePageCarded";
import { Button, TextField } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import store from "app/store/index";
import { useState } from "react";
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
    showInFilter: false,
  },
  {
    id: "type",
    align: "left",
    disablePadding: false,
    label: "Item Type",
    sort: false,
    showInFilter: false,
  },
  {
    id: "status",
    align: "left",
    disablePadding: false,
    label: "Status",
    sort: false,
    showInFilter: false,
  },
  {
    id: "created_at",
    align: "left",
    disablePadding: false,
    label: "Created At",
    sort: false,
    showInFilter: false,
  },
  // {
  //   id: "action",
  //   align: "left",
  //   disablePadding: false,
  //   label: "Action",
  //   sort: false,
  //   isAction: true,
  //   showInFilter: false,
  // },
];

function ProductCategoryList() {
  const { t } = useTranslation("manage-products")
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
    navigate("/apps/product-category/form/" + rowData?.id);
  }

  const onGetTableData = (childData) => {
    setTableData(childData);
  };

  const handleSearchCategory = (e) => {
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
          title={t("productservicecat")}
          action={"/apps/product-category/form"}
          navigateBack={() => navigate(-1)}
          checkPermission={checkPermission}
          // visibleButton={permission}
          permission={'accounting_product_category_create'}
          download={true}
          downloadData={tableData?.data?.data}
          columns={["name", "description", "created_at"]}
          downloadPdf={true}
        />
      }
      content={
        <div className="px-6">
          <div className="flex items-center gap-10 p-10 justify-center">
            <TextField
              label={t("searchproductservicecat")}
              type="text"
              variant="outlined"
              className="w-full"
              onChange={handleSearchCategory}
            />
          </div>

          <ListTable
            propsFilter={true}
            isCheckbox={true}
            cols={cols}
            onGetTableData={onGetTableData}
            resource={"category?item_type=Product&store_id=" + user?.data?.selected_store?.id}
            advanceSearch={searchedValue}
            isRefresh={refreshTable}
            resetRefresh={setRefreshTable}
            editRoleAction={
              hasActionPermission("accounting_product_category_update", allPermissions) ? (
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
          />
        </div>
      }
    />
  );
}

export default ProductCategoryList;
