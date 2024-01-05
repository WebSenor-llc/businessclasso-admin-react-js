import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import { Button, Tab, Tabs } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import hasActionPermission from "src/utils/hasActionPermission";

const cols = [
  {
    id: "name",
    align: "left",
    disablePadding: false,
    label: "Name",
    sort: false,
    showInFilter: true,
  },
  // {
  //   id: 'email',
  //   align: 'left',
  //   disablePadding: false,
  //   label: 'Email',
  //   sort: false,
  //   showInFilter: true,
  // },
  {
    id: "selected_store.business_name",
    align: "left",
    disablePadding: false,
    label: "Business Name",
    sort: false,
    showInFilter: true,
  },
  {
    id: "mobile",
    align: "left",
    disablePadding: false,
    label: "Mobile",
    sort: false,
    showInFilter: true,
  },
  {
    id: "created_at",
    align: "left",
    disablePadding: false,
    label: "Created On",
    sort: false,
    showInFilter: false,
  },
  {
    id: "status",
    align: "left",
    disablePadding: false,
    label: "Status",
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

function VendorList(props) {
  const navigate = useNavigate();
  const [permission, setPermission] = useState(false);
  const [tableData, setTableData] = useState(null);
  const [tabValue, setTabValue] = useState(0);
  const allPermissions = useSelector(({ auth }) => auth.permissions);

  function handleChangeTab(event, value) {
    setTabValue(value);
  }

  function pageEditProps(rowData) {
    navigate("/apps/update-partner/" + rowData?.id);
  }

  function pageViewProps(rowData) {
    navigate("/apps/partner-view/" + rowData?.id);
  }

  function pageBusinessProps(rowData) {
    navigate("/apps/partner-business/" + rowData?.id);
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
              title="Partners"
              action="/apps/partner/form"
              navigateBack={() => {
                navigate(-1);
              }}
              checkPermission={checkPermission}
              visibleButton={permission}
              permission={"partner_user_create"}
              download={true}
              downloadData={tableData?.data?.data}
              columns={["username", "mobile", "created_at", "status"]}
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
                propsFilter
                cols={cols}
                isCheckbox={true}
                sendNotification={true}
                onGetTableData={onGetTableData}
                resource="vendor"
                editRoleAction={
                  hasActionPermission("partner_user_update", allPermissions) ? (
                    <Button
                      size="small"
                      color="secondary"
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
                  hasActionPermission("partner_user_view", allPermissions) ? (
                    <React.Fragment>
                      <Button
                        size="small"
                        color="secondary"
                        variant="contained"
                        onGetProps={pageViewProps}
                      >
                        View
                      </Button>
                    </React.Fragment>
                  ) : (
                    ""
                  )
                }
                actionLength={2}
              />
            )}

            {tabValue === 1 && (
              <ListTable
                propsFilter
                cols={cols}
                isCheckbox={true}
                sendNotification={true}
                onGetTableData={onGetTableData}
                resource="vendor?status=active"
                editRoleAction={
                  hasActionPermission("partner_user_update", allPermissions) ? (
                    <Button
                      size="small"
                      color="secondary"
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
                  hasActionPermission("partner_user_view", allPermissions) ? (
                    <React.Fragment>
                      <Button
                        size="small"
                        color="secondary"
                        variant="contained"
                        onGetProps={pageViewProps}
                      >
                        View
                      </Button>
                    </React.Fragment>
                  ) : (
                    ""
                  )
                }
                actionLength={2}
              />
            )}

            {tabValue === 2 && (
              <ListTable
                propsFilter
                cols={cols}
                isCheckbox={true}
                sendNotification={true}
                onGetTableData={onGetTableData}
                resource="vendor?status=inactive"
                editRoleAction={
                  hasActionPermission("partner_user_update", allPermissions) ? (
                    <Button
                      size="small"
                      color="secondary"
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
                  hasActionPermission("partner_user_view", allPermissions) ? (
                    <React.Fragment>
                      <Button
                        size="small"
                        color="secondary"
                        variant="contained"
                        onGetProps={pageViewProps}
                      >
                        View
                      </Button>
                    </React.Fragment>
                  ) : (
                    ""
                  )
                }
                actionLength={2}
              />
            )}
          </React.Fragment>
        }
        innerScroll
      />
    </React.Fragment>
  );
}

export default VendorList;
