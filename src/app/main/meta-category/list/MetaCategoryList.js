import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import ListTable from "app/shared-components/table/ListTable";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import { Button, TextField } from "@mui/material";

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
    id: "type",
    align: "left",
    disablePadding: false,
    label: "Type",
    sort: false,
    showInFilter: true,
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
]

function MetaCategoryList() {
  const navigate = useNavigate();
  const [permission, setPermission] = useState(false);
  const [tableData, setTableData] = useState(null);
  const [searchedValue, setSearchedValue] = useState('')
  const [debounceTimeout, setDebounceTimeout] = useState(null);
  const [refreshTable, setRefreshTable] = useState(false)

  function pageEditProps(rowData) {
    navigate(`/apps/meta-category/form/${rowData?.id}`);
  }

  function pageViewProps(rowData) {
    navigate(`/apps/meta-category/${rowData?.type}/${rowData?.id}/list`);
  }

  const checkPermission = (childData) => {
    setPermission(childData);
  };

  const onGetTableData = (childData) => {
    setTableData(childData);
  };

  const handleSearchMetacategory = (e) => {
    if (debounceTimeout) {
      clearTimeout(debounceTimeout)
    }
    setDebounceTimeout(
      setTimeout(() => {
        setSearchedValue(e.target.value)
        setRefreshTable(true)
      }, 1000)
    )
  }

  return (
    <FusePageCarded
      classes={{
        content: "flex",
        contentCard: "overflow-hidden",
        header: "min-h-45 h-45 sm:h-72 sm:min-h-72",
      }}
      header={
        <CommonListHeader
          title={"Meta Category"}
          action={"/apps/meta-category/form"}
          metaCategoryForm
        />
      }
      content={
        <div className="px-6">
          <div className="flex items-center gap-10 p-10 justify-center">
            <TextField
              label="Search here"
              type="text"
              variant="outlined"
              className="w-full"
              onChange={handleSearchMetacategory}
            />
          </div>

          <ListTable
            propsFilter={true}
            cols={cols}
            isCategories={true}
            onGetTableData={onGetTableData}
            resource={`meta-category?parent_type=parent`}
            advanceSearch={searchedValue}
            isRefresh={refreshTable}
            resetRefresh={setRefreshTable}
            editRoleAction={
              <Button
                size="small"
                color="secondary"
                variant="contained"
                onGetProps={pageEditProps}
              >
                Edit
              </Button>
            }
            viewRowData={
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
            }
          />
        </div>
      }
    />
  );
}

export default MetaCategoryList;