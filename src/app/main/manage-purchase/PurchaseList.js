import FusePageCarded from "@fuse/core/FusePageCarded";
import ListTable from "app/shared-components/table/ListTable";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import { Button, TextField } from "@mui/material";
import AppConfig from "src/utils/appConfig";
import store from "app/store/index";
import { useSelector } from "react-redux";
import hasActionPermission from "src/utils/hasActionPermission";

const cols = [
  {
    id: "supplier.name",
    align: "left",
    disablePadding: false,
    label: "Supplier Name",
    sort: false,
    showInFilter: true,
  },
  {
    id: "invoice_no",
    align: "left",
    disablePadding: false,
    label: "Invoice Number",
    sort: false,
    showInFilter: true,
  },
  {
    id: "purchase_paid",
    align: "left",
    disablePadding: false,
    label: "Paid Total",
    sort: false,
    showInFilter: true,
  },
  {
    id: "purchase_status",
    align: "left",
    disablePadding: false,
    label: "Purchase Status",
    sort: false,
    showInFilter: true,
  },
  {
    id: "payment_status",
    align: "left",
    disablePadding: false,
    label: "Payment Status",
    sort: false,
    showInFilter: true,
  },
  {
    id: "delivery_status",
    align: "left",
    disablePadding: false,
    label: "Delivery Status",
    sort: false,
    showInFilter: true,
  },
  {
    id: "created_at",
    align: "left",
    disablePadding: false,
    label: "Purchse Date",
    sort: false,
    showInFilter: true,
  },
  {
    id: "action",
    align: "center",
    disablePadding: false,
    label: "Action",
    sort: false,
    isAction: true,
    showInFilter: false,
  },
];

function PurchaseList() {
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
    navigate("/apps/manage-purchase/form/" + rowData?.id);
  }

  function viewTransaction(rowData) {
    navigate(`/apps/purchase/transaction-history/${rowData?.id}`)
  }

  function handlePurchaseReturn(rowData) {
    navigate("/apps/purchase-return/form/" + rowData?.id);
  }

  function paymentAndReceipts(rowData) {
    navigate('/apps/purchase/payment-and-receipts/form/' + rowData?.id)
  }

  const onGetTableData = (childData) => {
    setTableData(childData);
  };

  const handleSearchPurchase = (e) => {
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

  function handleDownloadInvoice(rowData) {
    window.open(AppConfig.apiUrl + '/purchase-invoice/' + rowData?.id)
  }

  function handleViewInvoice(rowData) {
    navigate("/apps/invoice/purchase/" + rowData?.id, {
      state: { data: rowData, products: rowData?.purchaseitem }
    })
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
          title={"Purchase"}
          action={"/apps/manage-purchase/form"}
          navigateBack={() => navigate(-1)}
          checkPermission={checkPermission}
          visibleButton={permission}
          permission={'accounting_purchase_create'}
          download={true}
          downloadData={tableData?.data?.data}
          columns={["supplier.name", "invoice_no", "purchase_paid", "purchase_status", "payment_status", "delivery_status", "created_at"]}
          downloadPdf={true}
        />
      }
      content={
        <div className="px-6">
          <div className="flex items-center gap-10 p-10 justify-center">
            <TextField
              label="Search Purchase"
              type="text"
              variant="outlined"
              className="w-full"
              onChange={handleSearchPurchase}
            />
          </div>

          <ListTable
            propsFilter={true}
            isCheckbox={false}
            cols={cols}
            onGetTableData={onGetTableData}
            resource={"purchase?status=Complete&store_id=" + user?.data?.selected_store?.id}
            advanceSearch={searchedValue}
            isRefresh={refreshTable}
            resetRefresh={setRefreshTable}
            editRoleAction={
              hasActionPermission("accounting_purchase_update", allPermissions) ? (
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
            downloadInvoice={
              hasActionPermission("accounting_purchase_download_invoice", allPermissions) ? (
                <Button
                  size="small"
                  color="secondary"
                  variant="contained"
                  className="ml-3"
                  onGetProps={handleDownloadInvoice}
                >
                  Download Invoice
                </Button>
              ) : ""
            }
            purchaseReturnAction={
              hasActionPermission("accounting_purchase_return", allPermissions) ? (
                <React.Fragment>
                  <Button
                    size="small"
                    variant="contained"
                    color="secondary"
                    onGetProps={handlePurchaseReturn}
                  >
                    Return
                  </Button>
                </React.Fragment>
              ) : ""
            }
            viewInvoice={
              <Button
                size="small"
                variant="contained"
                color="secondary"
                onGetProps={handleViewInvoice}
              >
                View Invoice
              </Button>
            }
          />
        </div>
      }
    />
  );
}

export default PurchaseList;
