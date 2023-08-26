import FusePageCarded from "@fuse/core/FusePageCarded/FusePageCarded";
import { Create } from "@mui/icons-material";
import ListTable from "app/shared-components/table/ListTable";
import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import CommonListHeader from "src/app/common/common-list-header/CommonListHeader";
import RemoveRedEyeOutlinedIcon from "@mui/icons-material/RemoveRedEyeOutlined";
import { Tooltip } from "@mui/material";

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
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const type = queryParams.get('type');

  function pageEditProps(rowData) {
    navigate(`/apps/update-meta-category/${type}/${rowData?.id}`);
  }

  function pageViewProps(rowData) {
    navigate(`/apps/meta-category/${type}/${rowData?.id}`)
  }

  const checkPermission = (childData) => {
    setPermission(childData);
  };

  const onGetTableData = (childData) => {
    setTableData(childData);
  };

  const formattedHeading = () => {
    let label = type

    if (label?.includes("_")) {
      const replaced = label?.replaceAll("_", " ")
      const capitalized = replaced?.charAt(0)?.toUpperCase() + replaced?.slice(1)
      return label = capitalized
    } else {
      return label?.charAt(0)?.toLocaleUpperCase() + label?.slice(1)
    }
  }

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
              title={formattedHeading()}
              action={"/apps/meta-category/form/" + type}
              metaCategoryForm
            />
          </React.Fragment>
        }
        content={
          <ListTable
            propsFilter={true}
            cols={cols}
            isCategories={true}
            onGetTableData={onGetTableData}
            resource={`meta-category?metatype=${type}`}
            editRoleAction={
              <Create
                id="edit"
                className="cursor-pointer text-gray-800"
                onGetProps={pageEditProps}
              />
            }
            viewRowData={
              <Tooltip title="View">
                <RemoveRedEyeOutlinedIcon
                  id="view"
                  className="cursor-pointer text-gray-800"
                  onGetProps={pageViewProps}
                />
              </Tooltip>
            }
            actionLength={2}
          />
        }
      />
    </React.Fragment>
  );
}

export default MetaCategoryList;