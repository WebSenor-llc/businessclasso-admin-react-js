import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import { Create } from "@mui/icons-material";
import { Button, Tooltip } from "@mui/material";
import RemoveRedEyeOutlinedIcon from "@mui/icons-material/RemoveRedEyeOutlined";
import ListTable from "app/shared-components/table/ListTable";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import { useSelector } from "react-redux";
import hasActionPermission from "src/utils/hasActionPermission";

const cols = [
  {
    id: "title",
    align: "left",
    disablePadding: false,
    label: "Title",
    sort: false,
    showInFilter: false,
  },
  {
    id: "type",
    align: "left",
    disablePadding: false,
    label: "Type",
    sort: false,
    showInFilter: false,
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

function CMSList(props) {
  const navigate = useNavigate();
  const [permission, setPermission] = useState(false);
  const [tableData, setTableData] = useState(null);
  const allPermissions = useSelector(({ auth }) => auth.permissions)

  function pageEditProps(rowData) {
    navigate("/apps/cms/" + rowData?.id);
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
              title={"CMS"}
            //   action={"/apps/cms/form"}
              navigateBack={() => { navigate(-1) }}
              checkPermission={checkPermission}
              visibleButton={false}
              permission={'customer_user_create'}
              download={hasActionPermission("customer_user_data_export", allPermissions) ? true : false}
              downloadData={tableData?.data?.data}
              columns={["username", "promo_code", "mobile", "created_at","status"]}
              downloadPdf={false}
            />
          </React.Fragment>
        }
        content={
          <ListTable
            propsFilter={false}
            cols={cols}
            isCheckbox={false}
            sendNotification={false}
            onGetTableData={onGetTableData}
            resource={"cms"}
            editRoleAction={
              hasActionPermission("admin_customer_update", allPermissions) ? (
                <Button
                  size="small"
                  color="secondary"
                  variant="contained"
                  onGetProps={pageEditProps}
                >
                  Edit
                </Button>
              ) : ""
            }
           
            actionLength={2}
          />
        }
        innerScroll
      />
    </React.Fragment>
  );
}

export default CMSList;
