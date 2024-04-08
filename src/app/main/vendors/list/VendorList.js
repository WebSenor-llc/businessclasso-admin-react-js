import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import { Button, Tab, Tabs } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import hasActionPermission from "src/utils/hasActionPermission";
import AdvanceFilter from "../../customers/list/AdvanceFilters";
import apiService from "src/app/services/apiService/apiService";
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
    id: "selected_store.business_name",
    align: "left",
    disablePadding: false,
    label: "Business Name",
    sort: false,
    showInFilter: false,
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
    id: "gender.name",
    align: "left",
    disablePadding: false,
    label: "Gender",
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
    id: "qualification.name",
    align: "left",
    disablePadding: false,
    label: "Qualification",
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

function VendorList() {
  const { t } = useTranslation("vendor")
  const [data, setData] = useState({});
  const navigate = useNavigate();
  const [permission, setPermission] = useState(false);
  const [tableData, setTableData] = useState(null);
  const [tabValue, setTabValue] = useState(0);
  const allPermissions = useSelector(({ auth }) => auth.permissions);
  const [finalFilters, setFinalFilters] = useState({});
  const [showFilter, setShowFilter] = useState(false);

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

  useEffect(() => {
    apiService.getMetaCategory('custom').then(res => {
      if (res.code === 200) {
        let temp = {};
        res.data?.data?.map(({ type, childrens }) => {
          temp[`${type}`] = childrens.map(({ id, name }) => ({ id: id, label: name }))
        })
        setData(temp);
      }
    }).catch(er => console.log(er))
  }, [])

  return (
    <React.Fragment>
      <div className={`grid ${showFilter ? "sm:grid-cols-4" : ""}  grid-cols-1 gap-20`}>
        <div className="col-span-3">
          <FusePageCarded
            classes={{
              content: "flex",
              contentCard: "overflow-hidden",
              header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
            }}
            header={
              <React.Fragment>
                <CommonListHeader
                  title={t("PARTNERS")}
                  action="/apps/partner/form"
                  navigateBack={() => {
                    navigate(-1);
                  }}
                  checkPermission={checkPermission}
                  visibleButton={permission}
                  permission={"partner_user_create"}
                  download={true}
                  downloadData={tableData?.data?.data}
                  columns={["username", "name", "middle_name", "last_name", "business_name", "mobile", "wallet_balance", "created_at", "status"]}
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
                  <Button className="rounded-md  w-144" style={{ background: "#134697" }} onClick={() => setShowFilter(!showFilter)}>Advance Filters</Button>
                </div>

                {tabValue === 0 && (
                  <ListTable
                    advanceFilterApplied={JSON.stringify(finalFilters) !== "{}"}
                    finalFilters={finalFilters}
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
                          {t("EDIT")}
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
                    advanceFilterApplied={JSON.stringify(finalFilters) !== "{}"}
                    finalFilters={finalFilters}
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
                          {t("EDIT")}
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
                    advanceFilterApplied={JSON.stringify(finalFilters) !== "{}"}
                    finalFilters={finalFilters}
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
                          {t("EDIT")}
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
              </React.Fragment>
            }
            innerScroll
          />
        </div>
        {showFilter && (
          <div className="w-[20%] fixed right-[2rem] h-full flex items-center ">
            <AdvanceFilter isBusinessName={true} data={data} setShowFilter={() => setShowFilter(false)} view={['type_of_ownership', 'type_of_registered_ownership', 'business_category', 'business_nature', 'business_type', 'business_work_category', 'monthly_turnover', 'interest']} setFinalFilters={setFinalFilters} />
          </div>
        )}
      </div>
    </React.Fragment >
  );
}

export default VendorList;
