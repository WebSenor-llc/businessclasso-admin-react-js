import FusePageCarded from "@fuse/core/FusePageCarded";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ListTable from "app/shared-components/table/ListTable";
import DigitalPartnerFormDialog from "./DigitalPartnerFormDialog";
import { Button } from "@mui/material";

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
            propsFilter={true}
            isCheckbox={false}
            resource={"forms"}
            cols={cols}
            editRoleAction={
              <Button
                id="edit"
                size="small"
                onGetProps={(ev) =>
                  navigate(`/apps/digital-partner-form/form/${ev.id}`)
                }
              >
                Update
              </Button>
            }
          />

          {showForm && (
            <DigitalPartnerFormDialog
              show={showForm}
              onClose={() => setShowForm(false)}
            />
          )}
        </>
      }
    />
  );
};

export default DigitalPartnerFormList;
