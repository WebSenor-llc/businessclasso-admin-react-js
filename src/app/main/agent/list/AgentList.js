import FusePageCarded from "@fuse/core/FusePageCarded";
import { Button, Tab, Tabs } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import hasActionPermission from "src/utils/hasActionPermission";

const cols = [
  {
    id: "username",
    align: "left",
    disablePadding: false,
    label: "User Name",
    sort: false,
    showInFilter: true,
  },
  // {
  //     id: "email",
  //     align: "left",
  //     disablePadding: false,
  //     label: "Email",
  //     sort: false,
  //     showInFilter: true,
  // },
  {
    id: "mobile",
    align: "left",
    disablePadding: false,
    label: "Mobile",
    sort: false,
    showInFilter: true,
  },
  {
    id: "promo_code",
    align: "left",
    disablePadding: false,
    label: "Referral Code",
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

function AgentList() {
  const navigate = useNavigate();
  const [permission, setPermission] = useState(false);
  const [tableData, setTableData] = useState(null);
  const [tabValue, setTabValue] = useState(0);
  const allPermissions = useSelector(({ auth }) => auth.permissions);

  function handleChangeTab(event, value) {
    setTabValue(value);
  }

  function pageEditProps(rowData) {
    navigate("/apps/update-admin-role/" + rowData.id);
  }

  const checkPermission = (childData) => {
    setPermission(childData);
  };

  const onGetTableData = (childData) => {
    setTableData(childData);
  };

  const viewPromoterDetails = (rowData) => {
    navigate("/apps/promoters/overview/" + rowData?.id);
  };

  return (
    <FusePageCarded
      classes={{
        content: "flex",
        contentCard: "overflow-hidden",
        header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
      }}
      header={
        <React.Fragment>
          <CommonListHeader
            title={"Promoters"}
            action={"/apps/admin-role/form"}
            navigateBack={() => {
              navigate(-1);
            }}
            checkPermission={checkPermission}
            visibleButton={permission}
            permission={"promoter_user_create"}
            download={true}
            downloadData={tableData?.data?.data}
            columns={["username", "mobile", "promo_code"]}
            downloadPdf={true}
          />
        </React.Fragment>
      }
      content={
        <React.Fragment>
          <Tabs
            value={tabValue}
            onChange={handleChangeTab}
            indicatorColor="secondary"
            textColor="secondary"
            variant="scrollable"
            scrollButtons="auto"
            classes={{ root: "w-full h-64 border-b-1" }}
          >
            <Tab className="h-64" label="All" />
            <Tab className="h-64" label="Active" />
            <Tab className="h-64" label="Inactive" />
          </Tabs>

          {tabValue === 0 && (
            <ListTable
              propsFilter={true}
              cols={cols}
              isCheckbox={true}
              isAddPromoter={true}
              sendNotification={true}
              onGetTableData={onGetTableData}
              resource={"promoter-list"}
              editRoleAction={
                hasActionPermission("promoter_user_update", allPermissions) ? (
                  <Button
                    size="small"
                    className="primary-color"
                    variant="contained"
                    onGetProps={pageEditProps}
                  >
                    Edit
                  </Button>
                ) : (
                  ""
                )
              }
              viewRowData={
                hasActionPermission(
                  "promoter_commission_read",
                  allPermissions
                ) ? (
                  <React.Fragment>
                    <Button
                      size="small"
                      className="primary-color"
                      variant="contained"
                      onGetProps={viewPromoterDetails}
                    >
                      View Details
                    </Button>
                  </React.Fragment>
                ) : (
                  ""
                )
              }
              isDeletable={
                hasActionPermission("promoter_user_delete", allPermissions)
                  ? true
                  : false
              }
              deleteResource="promoter-delete/"
              deleteMethod="get"
            />
          )}

          {tabValue === 1 && (
            <ListTable
              propsFilter={true}
              cols={cols}
              isCheckbox={true}
              isAddPromoter={true}
              sendNotification={true}
              onGetTableData={onGetTableData}
              resource={"promoter-list?status=active"}
              editRoleAction={
                hasActionPermission("promoter_user_update", allPermissions) ? (
                  <Button
                    size="small"
                    className="primary-color"
                    variant="contained"
                    onGetProps={pageEditProps}
                  >
                    Edit
                  </Button>
                ) : (
                  ""
                )
              }
              viewRowData={
                hasActionPermission(
                  "promoter_commission_read",
                  allPermissions
                ) ? (
                  <React.Fragment>
                    <Button
                      size="small"
                      className="primary-color"
                      variant="contained"
                      onGetProps={viewPromoterDetails}
                    >
                      View Details
                    </Button>
                  </React.Fragment>
                ) : (
                  ""
                )
              }
              isDeletable={
                hasActionPermission("promoter_user_delete", allPermissions)
                  ? true
                  : false
              }
              deleteResource="promoter-delete/"
              deleteMethod="get"
            />
          )}

          {tabValue === 2 && (
            <ListTable
              propsFilter={true}
              cols={cols}
              isCheckbox={true}
              isAddPromoter={true}
              sendNotification={true}
              onGetTableData={onGetTableData}
              resource={"promoter-list?status=inactive"}
              editRoleAction={
                hasActionPermission("promoter_user_update", allPermissions) ? (
                  <Button
                    size="small"
                    className="primary-color"
                    variant="contained"
                    onGetProps={pageEditProps}
                  >
                    Edit
                  </Button>
                ) : (
                  ""
                )
              }
              viewRowData={
                hasActionPermission(
                  "promoter_commission_read",
                  allPermissions
                ) ? (
                  <React.Fragment>
                    <Button
                      size="small"
                      className="primary-color"
                      variant="contained"
                      onGetProps={viewPromoterDetails}
                    >
                      View Details
                    </Button>
                  </React.Fragment>
                ) : (
                  ""
                )
              }
              isDeletable={
                hasActionPermission("promoter_user_delete", allPermissions)
                  ? true
                  : false
              }
              deleteResource="promoter-delete/"
              deleteMethod="get"
            />
          )}
        </React.Fragment>
      }
      innerScroll
    />
  );
}

export default AgentList;
