import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import { Autocomplete, Button, Card, CardActions, CardContent, CardHeader, Checkbox, Chip, SvgIcon, Tab, Tabs, TextField, Typography } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import apiService from "src/app/services/apiService/apiService";
import CheckBoxIcon from '@mui/icons-material/CheckBox';
import hasActionPermission from "src/utils/hasActionPermission";
import AdvanceFilter from "./AdvanceFilters";
import { useTranslation } from "react-i18next";

const cols = [
  {
    id: "name",
    align: "left",
    disablePadding: false,
    label: "First Name",
    sort: false,
    showInFilter: true,
  },
  {
    id: "middle_name",
    align: "left",
    disablePadding: false,
    label: "Middle Name",
    sort: false,
    showInFilter: true,
  },
  {
    id: "last_name",
    align: "left",
    disablePadding: false,
    label: "Last Name",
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
    id: "promo_code",
    align: "left",
    disablePadding: false,
    label: "Referral Code",
    sort: false,
    showInFilter: true,
  },
  {
    id: "wallet_balance",
    align: "left",
    disablePadding: false,
    label: "Wallet Balance",
    sort: false,
    showInFilter: true,
  },
  {
    id: "address.area",
    align: "left",
    disablePadding: false,
    label: "Area",
    sort: false,
    showInFilter: true,
    showInTable: false,
  },
  {
    id: "address.city",
    align: "left",
    disablePadding: false,
    label: "City",
    sort: false,
    showInFilter: true,
    showInTable: false,
  },
  {
    id: "address.pincode",
    align: "left",
    disablePadding: false,
    label: "Pincode",
    sort: false,
    showInFilter: true,
    showInTable: false,
  },
  {
    id: "address.state",
    align: "left",
    disablePadding: false,
    label: "State",
    sort: false,
    showInFilter: true,
    showInTable: false,
  },
  {
    id: "address.street_name",
    align: "left",
    disablePadding: false,
    label: "Street Name",
    sort: false,
    showInFilter: true,
    showInTable: false,
  },
  {
    id: "address.street_no",
    align: "left",
    disablePadding: false,
    label: "Street No",
    sort: false,
    showInFilter: true,
    showInTable: false,
  },
  {
    id: "address.tehsil",
    align: "left",
    disablePadding: false,
    label: "Tehsil",
    sort: false,
    showInFilter: true,
    showInTable: false,
  },
  {
    id: "address?.ward_no",
    align: "left",
    disablePadding: false,
    label: "Ward No",
    sort: false,
    showInFilter: true,
    showInTable: false,
  },
  {
    id: "address.shop_no",
    align: "left",
    disablePadding: false,
    label: "Shop No",
    sort: false,
    showInFilter: true,
    showInTable: false,
  },
  {
    id: "address.sector",
    align: "left",
    disablePadding: false,
    label: "Sector",
    sort: false,
    showInFilter: true,
    showInTable: false,
  },
  {
    id: "mobile",
    align: "left",
    disablePadding: false,
    label: "Mobile",
    sort: false,
    showInFilter: true,
    showInTable: false,
  },
  {
    id: "gender.name",
    align: "left",
    disablePadding: false,
    label: "Gender",
    sort: false,
    showInFilter: true,
    showInTable: false,
  },
  {
    id: "occupation.name",
    align: "left",
    disablePadding: false,
    label: "Occupation",
    sort: false,
    showInFilter: true,
    showInTable: false,
  },
  {
    id: "religion.name",
    align: "left",
    disablePadding: false,
    label: "Religion",
    sort: false,
    showInFilter: true,
    showInTable: false,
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

function CustomerList() {
  const { t } = useTranslation("customer")
  const navigate = useNavigate();
  const [permission, setPermission] = useState(false);
  const [tableData, setTableData] = useState(null);
  const [tabValue, setTabValue] = useState(0);
  const allPermissions = useSelector(({ auth }) => auth.permissions);

  function handleChangeTab(event, value) {
    setTabValue(value);
  }

  function pageEditProps(rowData) {
    navigate("/apps/update-customer/" + rowData?.id);
  }

  function pageViewProps(rowData) {
    navigate("/apps/customer-view/" + rowData?.id);
  }

  const checkPermission = (childData) => {
    setPermission(childData);
  };

  const onGetTableData = (childData) => {
    setTableData(childData);
  };



  return (
    <div className="relative">

      <FusePageCarded
        classes={{
          content: "flex",
          contentCard: "overflow-hidden",
          header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
        }}
        header={
          <React.Fragment>
            <CommonListHeader
              title={t("CUSTOMER")}
              action={"/apps/customer/form"}
              navigateBack={() => {
                navigate(-1);
              }}
              checkPermission={checkPermission}
              visibleButton={permission}
              permission={"customer_user_create"}
              download={true}
              downloadData={tableData?.data?.data}
              columns={[
                "username",
                "name",
                "middle_name",
                "last_name",
                "promo_code",
                "mobile",
                "wallet_balance",
                "created_at",
                "status",
              ]}
              downloadPdf={true}
            />
          </React.Fragment>
        }
        content={
          <React.Fragment>
            <div className="flex gap-20 items-center">
              <Tabs
                value={tabValue}
                onChange={handleChangeTab}
                indicatorColor="secondary"
                textColor="secondary"
                variant="scrollable"
                scrollButtons="auto"
                classes={{ root: "w-full h-64 border-b-1" }}
              >
                <Tab className="h-64" label={t("ALL")} />
                <Tab className="h-64" label={t("ACTIVE")} />
                <Tab className="h-64" label={t("INACTIVE")} />
              </Tabs>
            </div>

            <div className="flex flex-auto flex-row gap-20">
              <div className="flex-auto">
                {tabValue === 0 && (
                  <ListTable
                    propsFilter={true}
                    cols={cols}
                    isCheckbox={true}
                    sendNotification={true}
                    onGetTableData={onGetTableData}
                    resource={"customer"}
                    editRoleAction={
                      hasActionPermission(
                        "customer_user_update",
                        allPermissions
                      ) ? (
                        <Button
                          size="small"
                          className="rounded-md"
                          color="secondary"
                          variant="contained"
                          onGetProps={pageEditProps}
                        >
                          {t("EDIT")}
                        </Button>
                      ) : (
                        ""
                      )
                    }
                    viewRowData={
                      hasActionPermission("view_customer_details", allPermissions) ? (
                        <React.Fragment>
                          <Button
                            size="small"
                            color="secondary"
                            className="rounded-md"
                            variant="outlined"
                            onGetProps={pageViewProps}
                          >
                            {t("VIEW")}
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
                    /* advanceFilterApplied={JSON.stringify(finalFilters)!=="{}"}
                   finalFilters={finalFilters} */
                    propsFilter={true}
                    cols={cols}
                    isCheckbox={true}
                    sendNotification={true}
                    onGetTableData={onGetTableData}
                    resource={"customer?status=active"}
                    editRoleAction={
                      hasActionPermission(
                        "customer_user_update",
                        allPermissions
                      ) ? (
                        <Button
                          size="small"
                          className="rounded-md"
                          color="secondary"
                          variant="contained"
                          onGetProps={pageEditProps}
                        >
                          {t("EDIT")}
                        </Button>
                      ) : (
                        ""
                      )
                    }
                    viewRowData={
                      hasActionPermission("view_customer_details", allPermissions) ? (
                        <React.Fragment>
                          <Button
                            size="small"
                            className="rounded-md"
                            color="secondary"
                            variant="outlined"
                            onGetProps={pageViewProps}
                          >
                            {t("VIEW")}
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
                    /* advanceFilterApplied={JSON.stringify(finalFilters)!=="{}"}
                   finalFilters={finalFilters} */
                    propsFilter={true}
                    cols={cols}
                    isCheckbox={true}
                    sendNotification={true}
                    onGetTableData={onGetTableData}
                    resource={"customer?status=inactive"}
                    editRoleAction={
                      hasActionPermission(
                        "customer_user_update",
                        allPermissions
                      ) ? (
                        <Button
                          size="small"
                          color="secondary"
                          className="rounded-md"
                          variant="contained"
                          onGetProps={pageEditProps}
                        >
                          {t("EDIT")}
                        </Button>
                      ) : (
                        ""
                      )
                    }
                    viewRowData={
                      hasActionPermission("view_customer_details", allPermissions) ? (
                        <React.Fragment>
                          <Button
                            size="small"
                            className="rounded-md"
                            color="secondary"
                            variant="outlined"
                            onGetProps={pageViewProps}
                          >
                            {t("VIEW")}
                          </Button>
                        </React.Fragment>
                      ) : (
                        ""
                      )
                    }
                    actionLength={2}
                  />
                )}
              </div>
              {/*  {showFilter&&(
              <div className="w-[30%] ">
               <AdvanceFilter view={['occupation','religion']} setFinalFilters={setFinalFilters}/>
              </div>
            )} */}
            </div>
          </React.Fragment>
        }
        innerScroll
      />
    </div>
  );
}

export default CustomerList;
