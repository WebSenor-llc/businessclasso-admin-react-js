import { Card, CardContent, Typography } from "@mui/material";
import ListTable from "app/shared-components/table/ListTable";
import RemoveRedEyeOutlinedIcon from "@mui/icons-material/RemoveRedEyeOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import { Create } from "@mui/icons-material";
import { useNavigate, useParams } from "react-router-dom";
import { Tooltip } from "@mui/material";
import { useState } from "react";

const cols = [
  {
    id: "store[0]business_name",
    align: "left",
    disablePadding: false,
    vendorStore: true,
    label: "Business Name",
    sort: false,
    showInFilter: true,
  },
  {
    id: "store[0]business_mobile",
    align: "left",
    disablePadding: false,
    label: "Mobile",
    vendorStore: true,
    sort: false,
    showInFilter: true,
  },
  {
    id: "store[0]created_at",
    align: "left",
    disablePadding: false,
    vendorStore: true,
    label: "Date",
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

function VendorStoreList() {
  const { vendor_id } = useParams();
  const navigate = useNavigate();
  const [tableData, setTableData] = useState(null);

  const onGetTableData = (childData) => {
    setTableData(childData);
  };

  function pageEditProps(rowData) {
    localStorage.setItem("current_vendor_id", vendor_id);
    navigate("/apps/vendor-store-update/" + rowData.store[0].id);
  }

  function pageViewProps(rowData) {
    navigate("/apps/vendor-store/" + rowData.store[0].id);
  }

  function pageDeleteProps(rowData) {}

  return (
    <div className="mt-16">
      <Card>
        <CardContent>
          <div className="flex justify-between items-center">
            <Typography variant="h5" component="div">
              Vendor Store
            </Typography>

            <div
              role="button"
              onClick={() => {
                navigate("/apps/vendor-store-form");
                localStorage.setItem("current_vendor_id", vendor_id);
              }}
            >
              <Create id="edit" className="cursor-pointer text-gray-800" />
            </div>
          </div>

          <div>
            <ListTable
              propsFilter={true}
              cols={cols}
              onGetTableData={onGetTableData}
              resource={"vendor-store/" + vendor_id}
              editRoleAction={
                <Create
                  id="edit"
                  className="cursor-pointer text-gray-800"
                  onGetProps={pageEditProps}
                />
              }
              viewRowData={
                <Tooltip title="Store Overview">
                  <RemoveRedEyeOutlinedIcon
                    id="view"
                    className="cursor-pointer text-gray-800"
                    onGetProps={pageViewProps}
                  />
                </Tooltip>
              }
              deleteRowDataAction={
                <Tooltip title="Delete">
                  <DeleteOutlineOutlinedIcon
                    id="delete"
                    className="cursor-pointer text-gray-800"
                    onGetProps={pageDeleteProps}
                  />
                </Tooltip>
              }
              actionLength={3}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default VendorStoreList;
