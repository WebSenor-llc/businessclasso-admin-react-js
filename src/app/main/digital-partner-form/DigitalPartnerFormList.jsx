import FusePageCarded from "@fuse/core/FusePageCarded";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ListTable from "app/shared-components/table/ListTable";
import DigitalPartnerFormDialog from "./DigitalPartnerFormDialog";
import { Button } from "@mui/material";
import store from "app/store/index";
import { showMessage } from "app/store/fuse/messageSlice";
import CommonActionModal from "src/app/common/common-action-modal/CommonActionModal";
import apiService from "src/app/services/apiService/apiService";

const cols = [
  {
    id: "title",
    align: "left",
    disablePadding: false,
    label: "Title",
    sort: true,
    showInFilter: true,
  },
  {
    id: "category.name",
    align: "left",
    disablePadding: false,
    label: "Category",
    sort: true,
    showInFilter: true,
  },
  {
    id: "fields_count",
    align: "left",
    disablePadding: false,
    label: "Total Fields",
    sort: true,
    showInFilter: true,
  },
  {
    id: "created_at",
    align: "left",
    disablePadding: false,
    label: "Created At",
    sort: true,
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

const DigitalPartnerFormList = () => {
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);
  const [refreshTable, setRefreshTable] = useState(false);
  const [deleteModal, setDeleteModal] = useState({ data: null, show: false });

  const handleDelete = async () => {
    setDeleteModal({ show: false, data: null });
    try {
      await apiService.deleteDigitalPartnerForm(deleteModal?.data?.id);
      setDeleteModal({ data: null, show: false });
      store.dispatch(
        showMessage({
          message: "Form deleted successfully",
          variant: "success",
        }),
      );
      setRefreshTable(!refreshTable);
    } catch (error) {
      console.log(error);
    }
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
          popupAction={() => setShowForm(true)}
          navigateBack={() => navigate(-1)}
          title={"Digital Partner Forms"}
          visibleButton={true}
          permission={""}
        />
      }
      content={
        <>
          <ListTable
            cols={cols}
            propsFilter={true}
            isCheckbox={false}
            resource={"forms"}
            isRefresh={refreshTable}
            resetRefresh={setRefreshTable}
            editRoleAction={
              <Button
                id="edit"
                size="small"
                color="error"
                onGetProps={(ev) =>
                  navigate(`/apps/digital-partner-form/form/${ev.id}`)
                }
              >
                Update
              </Button>
            }
            deleteTableRowDataAction={
              <Button
                variant="contained"
                size="small"
                onGetProps={(ev) => setDeleteModal({ data: ev, show: true })}
              >
                Delete
              </Button>
            }
          />

          {showForm && (
            <DigitalPartnerFormDialog
              show={showForm}
              onClose={() => setShowForm(false)}
            />
          )}

          {deleteModal.show && (
            <CommonActionModal
              open={deleteModal.show}
              title={"Delete Confirmation"}
              content={"Are you sure you want to delete this form?"}
              handleClose={() => setDeleteModal({ data: null, show: false })}
              actions={
                <React.Fragment>
                  <Button
                    variant="contained"
                    size="small"
                    onClick={() => setDeleteModal({ data: null, show: false })}
                  >
                    No
                  </Button>
                  <Button
                    size="small"
                    variant="contained"
                    onClick={handleDelete}
                  >
                    Yes
                  </Button>
                </React.Fragment>
              }
            />
          )}
        </>
      }
    />
  );
};

export default DigitalPartnerFormList;
