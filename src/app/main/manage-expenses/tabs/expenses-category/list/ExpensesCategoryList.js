import FusePageCarded from "@fuse/core/FusePageCarded";
import { Accordion, AccordionDetails, AccordionSummary, Typography, Button } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import React, { useState } from "react";
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import ExpensesCategoryForm from "../form/ExpensesCategoryForm";
import apiService from "src/app/services/apiService/apiService";
import DeleteConfirmation from "src/app/common/delete-confirmation/DeleteConfirmation";
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice";
import { useSelector } from "react-redux";
import hasActionPermission from "src/utils/hasActionPermission";

const cols = [
    {
        id: "expense_name",
        align: "left",
        disablePadding: false,
        label: "Expenses Name",
        sort: false,
        showInFilter: true,
    },
    {
        id: "expense_type",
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

function ExpensesCategoryList({ t, user }) {
    const [refreshTable, setRefreshTable] = useState(false)
    const [permission, setPermission] = useState(false);
    const [tableData, setTableData] = useState(null);
    const [expanded, setExpanded] = useState(false)
    const [editData, setEditData] = useState(null)
    const [isDeleting, setIsDeleting] = useState(false)
    const [deleteData, setDeleteData] = useState(null)
    const [showDeleteModal, setShowDeleteModal] = useState(false)
    const allPermissions = useSelector(({ auth }) => auth.permissions);

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    const onGetTableData = (childData) => {
        setTableData(childData);
    };

    function editCategory(rowData) {
        setEditData(rowData)
        setExpanded(true)
    }

    function deleteModal(rowData) {
        setDeleteData(rowData)
        setShowDeleteModal(true)
    }

    function handleDeleteData() {
        setIsDeleting(true)
        apiService.deleteExpenses(deleteData?.id).then(res => {
            if (res?.code == 200) {
                setRefreshTable(true)
                setShowDeleteModal(false)
                store.dispatch(showMessage({ message: res?.message, variant: 'success' }))
            }
        }).catch(error => console.log(error)).finally(() => setIsDeleting(false))
    }

    return (
        <>
            {hasActionPermission("accounting_expenses_category_create", allPermissions) ? (
                <div className="mb-10">
                    <Accordion expanded={expanded} onChange={(e) => setExpanded(!expanded)}>
                        <AccordionSummary
                            expandIcon={<AddCircleOutlineIcon />}
                            aria-controls="panel1bh-content"
                            id="panel1bh-header"
                        >
                            <Typography className="font-medium">
                                {t("ADDCATEGORY")}
                            </Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                            <ExpensesCategoryForm
                                t={t}
                                user={user}
                                setRefreshTable={setRefreshTable}
                                setExpanded={setExpanded}
                                editData={editData}
                                setEditData={setEditData}
                            />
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
                        resource={"get-all-expenses?item_type=Expenses&store_id=" + user?.data?.selected_store?.id}
                        isRefresh={refreshTable}
                        resetRefresh={setRefreshTable}
                        isExpensesList={true}
                        editRoleAction={
                            hasActionPermission("accounting_expenses_category_update", allPermissions) ? (
                                <Button
                                    size="small"
                                    color="secondary"
                                    variant="contained"
                                    onGetProps={editCategory}
                                >
                                    {t("EDIT")}
                                </Button>
                            ) : ""
                        }
                        deleteRowDataAction={
                            hasActionPermission("accounting_expenses_category_delete", allPermissions) ? (
                                <React.Fragment>
                                    <Button
                                        size="small"
                                        color="error"
                                        variant="contained"
                                        onGetProps={deleteModal}
                                    >
                                        {t("DELETE")}
                                    </Button>
                                </React.Fragment>
                            ) : ""
                        }
                    />
                }
            />

            {showDeleteModal && (
                <DeleteConfirmation
                    show={showDeleteModal}
                    setShow={setShowDeleteModal}
                    loading={isDeleting}
                    onSubmit={handleDeleteData}
                />
            )}
        </>
    )
}

export default ExpensesCategoryList