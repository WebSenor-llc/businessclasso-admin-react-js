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
const MySVGComponent = ({ onclick }) => {
  return (
    <SvgIcon className="customClose bg-gray-400 pl-5 cursor-pointer pt-5 rounded-full" viewBox='0 0 11 11' onClick={onclick}>
      <svg className="MuiSvgIcon-root MuiChip-deleteIcon " width="8" height="8" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8.82831 8.82837L3.17145 3.17151" stroke="#808080"></path>
        <path d="M3.17145 8.82837L8.8283 3.17152" stroke="#808080"></path>
      </svg>
    </SvgIcon>
  )
}
const cols = [
  {
    id: "name",
    align: "left",
    disablePadding: false,
    label: "Name",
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
  // {
  //   id: "email",
  //   align: "left",
  //   disablePadding: false,
  //   label: "Email",
  //   sort: false,
  //   showInFilter: true,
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
const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
const checkedIcon = <CheckBoxIcon fontSize="small" />;
function CustomerList(props) {
  const navigate = useNavigate();
  const [permission, setPermission] = useState(false);
  const [tableData, setTableData] = useState(null);
  const [tabValue, setTabValue] = useState(0);
  const [showFilter,setShowFilter]=useState(false);
  const allPermissions = useSelector(({ auth }) => auth.permissions);
  const [data,setData]=useState({});
  const [uncheckId,setUncheckId]=useState("");
  const [modalData, setModalData] = useState({ id: "", type: "" });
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

  const handleSelectCheckbox = (type, e) => {
    const value = e.target.value;
    const checked = e.target.checked;
    const parent=data?.occupation.find((el)=>el.id===Number(value));
    setUncheckId(value);
    if (checked) {
      //const temp = [...watch(type)];
      if(parent?.childrens?.length>0){
        parent?.childrens?.map((item,index)=>{
          temp.push({ id: item.id?.toString(), label: item.name, isSelected: false });
        })
      }
      temp.push({ id: value?.toString(), label: e.target.name, isSelected: false });
    //  setValue(type, temp);
    } else {
     // const isSelected = watch(type)?.find((item) => item?.id == value);
      if (isSelected?.primary_key) {
        setModalData({
          id: isSelected?.primary_key,
          label: isSelected.name,
          type: type == "income_group" ? "income-group" : type,
        });
       
      } else {
        /* const updated = watch(type)?.filter(
          (item) => item?.id != e.target.value
        ); */
       // setValue(type, updated);
      }
    }
  };
  useEffect(()=>{
    apiService.getMetaCategory('custom').then(res=>{
      console.log(res);
      if(res.code===200){
        let temp={};
      const newData=
      res.data?.data?.map(({type,childrens})=>{
        temp[`${type}`]=childrens.map(({id,name})=>({id:id,label:name}))
      })
      console.log(temp)
      setData(temp);
      }
    })
  },[])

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
              title={"Customer"}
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
                "promo_code",
                "mobile",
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
              <Tab className="h-64" label="All" />
              <Tab className="h-64" label="Active" />
              <Tab className="h-64" label="Inactive" />
            </Tabs>
            <Button className="rounded-md  w-144" style={{background:"#134697"}} onClick={()=>setShowFilter(!showFilter)}>Advance Filters</Button>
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
                    "admin_customer_update",
                    allPermissions
                  ) ? (
                    <Button
                      size="small"
                      className="rounded-md"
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
                  hasActionPermission("admin_customer_view", allPermissions) ? (
                    <React.Fragment>
                      <Button
                        size="small"
                        color="secondary"
                        className="rounded-md"
                        variant="outlined"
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
                propsFilter={true}
                cols={cols}
                isCheckbox={true}
                sendNotification={true}
                onGetTableData={onGetTableData}
                resource={"customer?status=active"}
                editRoleAction={
                  hasActionPermission(
                    "admin_customer_update",
                    allPermissions
                  ) ? (
                    <Button
                      size="small"
                      className="rounded-md"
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
                  hasActionPermission("admin_customer_view", allPermissions) ? (
                    <React.Fragment>
                      <Button
                        size="small"
                        className="rounded-md"
                        color="secondary"
                        variant="outlined"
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
                propsFilter={true}
                cols={cols}
                isCheckbox={true}
                sendNotification={true}
                onGetTableData={onGetTableData}
                resource={"customer?status=inactive"}
                editRoleAction={
                  hasActionPermission(
                    "admin_customer_update",
                    allPermissions
                  ) ? (
                    <Button
                      size="small"
                      color="secondary"
                      className="rounded-md"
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
                  hasActionPermission("admin_customer_view", allPermissions) ? (
                    <React.Fragment>
                      <Button
                        size="small"
                        className="rounded-md"
                        color="secondary"
                        variant="outlined"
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
            </div>
            {showFilter&&(
              <div className="w-[30%] ">
                <Card className="py-20">
                  <CardHeader
                  title="Advance Filters"
                  className="border-b-1 flex mx-auto my-0"
                  />
                  <CardContent>
                    <div>
                    <Typography>Occupation</Typography>
                    <div className="mt-10">
                    <Autocomplete
                          multiple
                          limitTags={2}

                          id="checkboxes-tags-demo"
                          options={data?.type_of_ownership}
                          disableCloseOnSelect
                         // value={watch("type_of_ownership")}
                          disablePortal={true}
                          getOptionLabel={(option) => option.label}
                          renderOption={(props, option, { selected }) => (
                            <li {...props}>
                              <Checkbox
                                icon={icon}
                                checkedIcon={checkedIcon}
                                style={{ marginRight: 8 }}
                               /*  checked={watch("type_of_ownership")?.find(
                                  (elem) => elem?.id == option?.id
                                )} */
                                name={option.label}
                                value={option?.id}
                                onChange={(e) => handleSelectCheckbox("type_of_ownership", e)}
                              />
                              {option.label}
                            </li>
                          )}
                          renderTags={(value, getTagProps) =>
                            <div className="max-h-[10rem] overflow-y-scroll">
                              {value.map((option, index) => (
                                <Chip variant="filled" label={option.label} deleteIcon={<MySVGComponent onclick={() => handleSelectCheckbox("type_of_ownership", { target: { value: option.id, checked: false } })} />}   {...getTagProps({ index })} />
                              ))}
                            </div>
                          }
                         
                          renderInput={(params) => (
                            <TextField {...params} label="Type of Owership" placeholder="Search" />
                          )}
                        />
                    </div>
                    </div>
                    <div className="mt-10">
                    <Typography>Income Group</Typography>
                    <div className="mt-10">
                    <Autocomplete
                          multiple
                          limitTags={2}

                          id="checkboxes-tags-demo"
                          options={data?.income_group}
                          disableCloseOnSelect
                         // value={watch("type_of_ownership")}
                          disablePortal={true}
                          getOptionLabel={(option) => option.label}
                          renderOption={(props, option, { selected }) => (
                            <li {...props}>
                              <Checkbox
                                icon={icon}
                                checkedIcon={checkedIcon}
                                style={{ marginRight: 8 }}
                               /*  checked={watch("type_of_ownership")?.find(
                                  (elem) => elem?.id == option?.id
                                )} */
                                name={option.label}
                                value={option?.id}
                                onChange={(e) => handleSelectCheckbox("income_group", e)}
                              />
                              {option.label}
                            </li>
                          )}
                          renderTags={(value, getTagProps) =>
                            <div className="max-h-[10rem] overflow-y-scroll">
                              {value.map((option, index) => (
                                <Chip variant="filled" label={option.label} deleteIcon={<MySVGComponent onclick={() => handleSelectCheckbox("income_group", { target: { value: option.id, checked: false } })} />}   {...getTagProps({ index })} />
                              ))}
                            </div>
                          }
                         
                          renderInput={(params) => (
                            <TextField {...params} label="Income Group" placeholder="Search" />
                          )}
                        />
                    </div>
                    </div>

                  </CardContent>
                  <CardActions className="flex justify-center gap-10">
                    <Button variant="outlined" className="rounded-md " onClick={()=>{setShowFilter(false)}}>Close</Button>
                    <Button variant="contained" className="rounded-md p-8 " style={{background:"#134697"}} onClick={()=>{}}>Reset</Button>
                    <Button variant="outlined" className="rounded-md " onClick={()=>{}}>Filter</Button>
                  </CardActions>
                </Card>
              </div>
            )}
            </div>
          </React.Fragment>
        }
        innerScroll
      />
    </div>
  );
}

export default CustomerList;
