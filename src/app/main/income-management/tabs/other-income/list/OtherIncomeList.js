import FusePageCarded from "@fuse/core/FusePageCarded";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Button,
  Typography,
} from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import { useState } from "react";
import OtherIncomeForm from "../form/OtherIncomeForm";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import store from "app/store/index";
import { useSelector } from "react-redux";
import hasActionPermission from "src/utils/hasActionPermission";
import SettleIncomeAssets from "./SettleIncomeAssets";

const cols = [
  {
    id: "expenses.expense_name",
    align: "left",
    disablePadding: false,
    label: "Other Income Name",
    sort: false,
    showInFilter: true,
  },
  {
    id: "expenses.expense_type",
    align: "left",
    disablePadding: false,
    label: "Other Income Type",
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
    id: "amount",
    align: "left",
    disablePadding: false,
    label: "Amount",
    sort: false,
    showInFilter: true,
  },
  {
    id: "credit_amount",
    align: "left",
    disablePadding: false,
    label: "Due Amount",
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

function OtherIncomeList({ t }) {
  const { user } = store.getState();
  const [refreshTable, setRefreshTable] = useState(false);
  const [permission, setPermission] = useState(false);
  const [tableData, setTableData] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const [rowData, setRowData] = useState(null);
  const [settleModal, setSettleModal] = useState(false);
  const allPermissions = useSelector(({ auth }) => auth?.permissions);

  const checkPermission = (childData) => {
    setPermission(childData);
  };

  const onGetTableData = (childData) => {
    setTableData(childData);
  };

  const settleDueAmount = (rowData) => {
    setRowData(rowData);
    setSettleModal(true);
  };

  return (
    <>
      <div className="mb-10">
        <Accordion expanded={expanded} onChange={(e) => setExpanded(!expanded)}>
          <AccordionSummary
            expandIcon={<AddCircleOutlineIcon />}
            aria-controls="panel1bh-content"
            id="panel1bh-header"
          >
            <Typography className="font-medium">
              {t("FILLOTHERINCOME")}
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <OtherIncomeForm
              t={t}
              setRefreshTable={setRefreshTable}
              setExpanded={setExpanded}
            />
          </AccordionDetails>
        </Accordion>
      </div>

      <FusePageCarded
        classes={{
          content: "flex",
          contentCard: "overflow-hidden",
          header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
        }}
        content={
          <ListTable
            propsFilter={true}
            isCheckbox={true}
            cols={cols}
            onGetTableData={onGetTableData}
            resource={
              "fill-expenses-list?expense_type=transactions&item_type=Income&store_id=" +
              user?.data?.selected_store?.id
            }
            isRefresh={refreshTable}
            resetRefresh={setRefreshTable}
            isExpensesList={true}
            incomeList={true}
            settleIncomeAssets={
              <Button
                variant="contained"
                color="secondary"
                size="small"
                onGetProps={settleDueAmount}
              >
                Settle Due Amount
              </Button>
            }
          />
        }
      />

      {settleModal && (
        <SettleIncomeAssets
          rowData={rowData}
          open={settleModal}
          refetch={() => setRefreshTable(true)}
          onClose={() => setSettleModal(false)}
        />
      )}
    </>
  );
}

export default OtherIncomeList;
