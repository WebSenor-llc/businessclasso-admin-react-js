import FusePageCarded from "@fuse/core/FusePageCarded";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ListTable from "app/shared-components/table/ListTable";
import DigitalPartnerFormDialog from "./DigitalPartnerFormDialog";

const DigitalPartnerFormList = () => {
  const navigate = useNavigate();
  const [parentTab, setParentTab] = useState(0);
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
            cols={[]}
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
