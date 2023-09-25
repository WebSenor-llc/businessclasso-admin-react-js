import { useState } from "react";
import ListTable from "app/shared-components/table/ListTable";
import { useNavigate } from "react-router-dom";
import { Create } from "@mui/icons-material";
import FileCopyOutlinedIcon from '@mui/icons-material/FileCopyOutlined';
import { Tooltip } from "@mui/material";

const cols = [
    {
        id: "campaign_name",
        align: "left",
        disablePadding: false,
        label: "Capaign Name",
        sort: false,
        showInFilter: true,
    },
    {
        id: "advertisement_type",
        align: "left",
        disablePadding: false,
        label: "Advertisement Type",
        sort: false,
        showInFilter: true,
    },
    {
        id: "ads_create_for",
        align: "left",
        disablePadding: false,
        label: "Ad Create For",
        sort: false,
        showInFilter: true,
    },
    {
        id: "images.image_src",
        align: "lef",
        disablePadding: false,
        label: "Banner",
        sort: false,
        showInFilter: true,
        isImageSrc: true,
    },
    {
        id: "remaining_budget",
        align: "left",
        disablePadding: false,
        label: "Prepaid Budget",
        sort: false,
        showInFilter: true,
    },
    {
        id: "postpaid_budget",
        align: "left",
        disablePadding: false,
        label: "Postpaid Budget",
        sort: false,
        showInFilter: true,
    },
    {
        id: "postpaid_remaining_budget",
        align: "left",
        disablePadding: false,
        label: "Postpaid Remaining Budget",
        sort: false,
        showInFilter: true,
    },
    {
        id: "ad_type",
        align: "left",
        disablePadding: false,
        label: "Ad Type",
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

function DraftAdList({ handleDuplicateAd, refreshTable, setRefreshTable }) {
    const navigate = useNavigate();
    const [permission, setPermission] = useState(false);
    const [tableData, setTableData] = useState(null);
    const [tabValue, setTabValue] = useState(0);

    function handleChangeTab(event, value) {
        setTabValue(value);
    }

    const checkPermission = (childData) => {
        setPermission(childData);
    };

    function pageEditProps(rowData) {
        if (rowData?.vendor_id) {
            navigate("/apps/create-ad-for-vendor/form/" + rowData.id);
        } else if (rowData?.advertisement_type == 'Flash') {
            navigate("/apps/create-flash-ad/form/" + rowData.id);
        } else {
            navigate("/apps/create-ad-for-admin/form/" + rowData.id);
        }
    }

    const onGetTableData = (childData) => {
        setTableData(childData);
    };

    return (
        <ListTable
            propsFilter={true}
            cols={cols}
            onGetTableData={onGetTableData}
            resource={"advertisement?status=Draft"}
            isRefresh={refreshTable}
            resetRefresh={setRefreshTable}
            editRoleAction={
                <Create
                    id="edit"
                    className="cursor-pointer text-gray-800"
                    onGetProps={pageEditProps}
                />
            }
            viewRowData={
                <Tooltip title="Duplicate Ad">
                    <FileCopyOutlinedIcon
                        className="cursor-pointer text-gray-800"
                        onGetProps={handleDuplicateAd}
                    />
                </Tooltip>
            }
            actionLength={2}
        />
    )
}

export default DraftAdList