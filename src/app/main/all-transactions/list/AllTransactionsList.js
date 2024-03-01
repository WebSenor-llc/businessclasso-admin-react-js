import FusePageCarded from "@fuse/core/FusePageCarded";
import ListTable from "app/shared-components/table/ListTable";
import store from "app/store/index";
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import { Button } from "@mui/material"
import OtherLedgerType from "../details/OtherLedgerType";

const cols = [
  {
    id: "type",
    align: "left",
    disablePadding: false,
    label: "Type",
    sort: false,
    showInFilter: true,
  },
  {
    id: "transaction_type",
    align: "left",
    disablePadding: false,
    label: "Transaction Type",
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
    id: "debit",
    align: "left",
    disablePadding: false,
    label: "Debit",
    sort: false,
    showInFilter: true,
  },
  {
    id: "credit",
    align: "left",
    disablePadding: false,
    label: "Credit",
    sort: false,
    showInFilter: true,
  },
];

const otherTransactionTypes = ["Other_Income", "Expenses", "Capital", "current_assets", "non_current_assets", "fixed_assets", "non_current_investments", "deferred_tax_assets_net", 'long_term_loans_and_advances', "other_non_current_assets", "current_investments", "short_term_loans_and_advances", "other_current_assets", "current_liabilities", "non_current_liabilities", "current_liabilities", "deferred_tax_liabilities_net", "other_long_term_liabilities", "short_term_borrowings", "other_current_liabilities", "opening_balance"]

function AllTransactionsList() {
  const navigate = useNavigate();
  const { user } = store.getState();
  const { state } = useLocation()
  const [query, setQuery] = useState('')
  const [tableData, setTableData] = useState(null);
  const [permission, setPermission] = useState(false);
  const [refreshTable, setRefreshTable] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [modalData, setModalData] = useState(null)

  useEffect(() => {
    if (state?.data) {
      const params = state?.data
      let url1 = ''
      params?.data_key?.forEach((elem, index) => {
        url1 += `${params?.key}[${index}]=${elem}&`
      })
      let url2 = ''
      params?.data_key_two?.forEach((elem, index) => {
        url1 += `${params?.key_two}[${index}]=${elem}&`
      })
      setQuery(url1 + url2)
      setRefreshTable(true)
    }
  }, [])

  const checkPermission = (childData) => {
    setPermission(childData);
  };

  const onGetTableData = (childData) => {
    setTableData(childData);
  };

  function pageEditProps(rowData) {
    if (otherTransactionTypes?.includes(rowData?.transaction_type)) {
      setModalData(rowData)
      setShowModal(true)
    } else {
      navigate(`/apps/all-transactions/details/${rowData?.other_id}/${rowData?.transaction_type}`)
    }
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
          title={"All Transactions"}
          navigateBack={() => navigate(-1)}
          download={true}
          downloadData={tableData?.data?.data}
          columns={["type", "transaction_type", "remark", "debit", "credit"]}
          downloadPdf={true}
        />
      }
      content={
        <div className="px-6">
          <ListTable
            propsFilter={true}
            isCheckbox={false}
            cols={cols}
            onGetTableData={onGetTableData}
            isRefresh={refreshTable}
            resetRefresh={setRefreshTable}
            resource={`accounting-transaction-history?store_id=${user?.data?.selected_store?.id}&${query}`}
            actionLength={2}
            editRoleAction={
              <Button
                size="small"
                variant="contained"
                color="secondary"
                onGetProps={pageEditProps}
              >
                View Details
              </Button>
            }
          />

          {showModal && (
            <OtherLedgerType show={showModal} setShow={setShowModal} params={modalData} user={user} />
          )}
        </div>
      }
    />
  );
}

export default AllTransactionsList;
