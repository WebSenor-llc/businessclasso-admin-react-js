import FusePageCarded from "@fuse/core/FusePageCarded";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Button,
  Typography,
} from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import React, { useState } from "react";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import OtherIncomeCategoryForm from "../form/OtherIncomeCategoryForm";
import store from "app/store/index";
import { useSelector } from "react-redux";
import hasActionPermission from "src/utils/hasActionPermission";
import apiService from "src/app/services/apiService/apiService";
import { showMessage } from "app/store/fuse/messageSlice";
import DeleteConfirmation from "src/app/common/delete-confirmation/DeleteConfirmation";

const cols = [
  {
    id: "expense_name",
    align: "left",
    disablePadding: false,
    label: "Income Name",
    sort: false,
    showInFilter: true,
  },
  {
    id: "expense_type",
    align: "left",
    disablePadding: false,
    label: "Income Type",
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

function OtherIncomeCategoryList({ t }) {
  const { user } = store.getState();
  const [expanded, setExpanded] = useState(false);
  const [tableData, setTableData] = useState(null);
  const [deleteData, setDeleteData] = useState(null);
  const [permission, setPermission] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [refreshTable, setRefreshTable] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const allPermissions = useSelector(({ auth }) => auth?.permissions);

  const checkPermission = (childData) => {
    setPermission(childData);
  };

  const onGetTableData = (childData) => {
    setTableData(childData);
  };

  function handleDeleteData() {
    setIsDeleting(true);
    apiService
      .deleteExpenses(deleteData?.id)
      .then((res) => {
        if (res?.code == 200) {
          setRefreshTable(true);
          setShowDeleteModal(false);
          store.dispatch(
            showMessage({ message: res?.message, variant: "success" })
          );
        }
      })
      .catch((error) => console.log(error))
      .finally(() => setIsDeleting(false));
  }

  function deleteModal(rowData) {
    setDeleteData(rowData);
    setShowDeleteModal(true);
  }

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
              {t("ADDINCOMECATEGORY")}
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <OtherIncomeCategoryForm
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
              "get-all-expenses?item_type=Income&store_id=" +
              user?.data?.selected_store?.id
            }
            isRefresh={refreshTable}
            resetRefresh={setRefreshTable}
            isExpensesList={true}
            // deleteRowDataAction={
            //   <React.Fragment>
            //     <Button
            //       size="small"
            //       color="error"
            //       variant="contained"
            //       onGetProps={deleteModal}
            //     >
            //       {t("DELETE")}
            //     </Button>
            //   </React.Fragment>
            // }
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
  );
}

export default OtherIncomeCategoryList;
