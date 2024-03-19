import FusePageCarded from "@fuse/core/FusePageCarded";
import { Accordion, AccordionDetails, AccordionSummary, Typography } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import { useState } from "react";
import ExpensesForm from "../form/ExpensesForm";
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { useSelector } from "react-redux";
import hasActionPermission from "src/utils/hasActionPermission";

const cols = [
    {
        id: "expenses.expense_name",
        align: "left",
        disablePadding: false,
        label: "Expenses Name",
        sort: false,
        showInFilter: true,
    },
    {
        id: "expenses.expense_type",
        align: "left",
        disablePadding: false,
        label: "Expenses Type",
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
        id: "created_at",
        align: "left",
        disablePadding: false,
        label: "Created At",
        sort: false,
        showInFilter: true,
    },
];

function ExpensesList({ t, user }) {
    const [refreshTable, setRefreshTable] = useState(false)
    const [permission, setPermission] = useState(false);
    const [tableData, setTableData] = useState(null);
    const [expanded, setExpanded] = useState(false)
    const allPermissions = useSelector(({ auth }) => auth.permissions);

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    const onGetTableData = (childData) => {
        setTableData(childData);
    };

    return (
        <>
            {hasActionPermission("accounting_expenses_create", allPermissions) ? (
                <div className="mb-10">
                    <Accordion expanded={expanded} onChange={(e) => setExpanded(!expanded)}>
                        <AccordionSummary
                            expandIcon={<AddCircleOutlineIcon />}
                            aria-controls="panel1bh-content"
                            id="panel1bh-header"
                        >
                            <Typography className="font-medium">
                                {t("FILLEXPENSES")}
                            </Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                            <ExpensesForm t={t} user={user} setRefreshTable={setRefreshTable} setExpanded={setExpanded} />
                        </AccordionDetails>
                    </Accordion>
                </div>
            ) : ""}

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
                        resource={"fill-expenses-list?expense_type=transactions&item_type=Expenses&store_id=" + user?.data?.selected_store?.id}
                        isRefresh={refreshTable}
                        resetRefresh={setRefreshTable}
                        isExpensesList={true}
                    />
                }
            />
        </>
    )
}

export default ExpensesList