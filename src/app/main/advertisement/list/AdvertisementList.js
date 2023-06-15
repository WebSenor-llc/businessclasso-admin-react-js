import React, { useState } from "react";
import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import { Create } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import ListTable from "app/shared-components/table/ListTable";

const cols = [];

function AdvertisementList() {
  const navigate = useNavigate();
  const [permission, setPermission] = useState(false);
  const [tableData, setTableData] = useState(null);

  function pageEditProps(rowData) {
    navigate("/apps/update-advertisement/" + rowData?.id);
  }

  const checkPermission = (childData) => {
    setPermission(childData);
  };

  const onGetTableData = (childData) => {
    setTableData(childData);
  };

  return (
    <React.Fragment>
      <FusePageCarded
        classes={{
          content: "flex",
          contentCard: "overflow-hidden",
          header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
        }}
        header={
          <React.Fragment>
            <CommonListHeader
              title={"Advertisements"}
              action={"/apps/advertisement/form"}
            />
          </React.Fragment>
        }
        content={
          <ListTable
            propsFilter={true}
            cols={cols}
            onGetTableData={onGetTableData}
            resource={"master-commission"}
            editRoleAction={
              <Create
                id="edit"
                className="cursor-pointer text-gray-800"
                onGetProps={pageEditProps}
              />
            }
            actionLength={2}
          />
        }
      />
    </React.Fragment>
  );
}

export default AdvertisementList;
